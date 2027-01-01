'use client';
import './FramerAuthBridgeSimulator.styles.css';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Laptop,
  CheckCircle2,
  Copy,
  Check,
  RefreshCw,
  Terminal,
  Database,
  ArrowRight,
  Zap,
  Play,
  FileCode,
} from 'lucide-react';
import { REGISTERED_PLUGINS } from '@/lib/plugins-registry';

interface ReceivedAuthPayload {
  type?: string;
  token?: string;
  plugin?: string;
  user?: {
    email?: string;
    plan?: string;
    [key: string]: unknown;
  };
  [key: string]: unknown;
}

interface VerificationResult {
  valid?: boolean;
  error?: string;
  [key: string]: unknown;
}

export default function FramerAuthBridgeSimulator() {
  const [selectedPlugin, setSelectedPlugin] = useState<string>('qube-auth');
  const [customSlug, setCustomSlug] = useState<string>('');
  const [authStatus, setAuthStatus] = useState<'idle' | 'listening' | 'authenticated'>('idle');
  const [receivedPayload, setReceivedPayload] = useState<ReceivedAuthPayload | null>(null);
  const [verificationResult, setVerificationResult] = useState<VerificationResult | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);
  const [copiedSnippet, setCopiedSnippet] = useState(false);

  const activeSlug = selectedPlugin === 'custom' ? (customSlug || 'my-future-plugin') : selectedPlugin;

  // Listen for postMessage from the popup
  useEffect(() => {
    const handleMessage = async (event: MessageEvent) => {
      // Validate message structure
      if (event.data && event.data.type === 'QUBTIC_AUTH_SUCCESS') {
        console.log('Received Qubtic Auth Handshake:', event.data);
        setReceivedPayload(event.data as ReceivedAuthPayload);
        setAuthStatus('authenticated');

        // Automatically verify token via Qubtic backend
        setIsVerifying(true);
        try {
          const tokenStr = String(event.data.token || '');
          const pluginStr = String(event.data.plugin || activeSlug);
          const res = await fetch(`/api/framer-auth/verify?token=${encodeURIComponent(tokenStr)}&plugin=${encodeURIComponent(pluginStr)}`);
          const verifyJson = (await res.json()) as VerificationResult;
          setVerificationResult(verifyJson);
        } catch (e: unknown) {
          const msg = e instanceof Error ? e.message : 'Unknown error';
          setVerificationResult({ valid: false, error: msg });
        } finally {
          setIsVerifying(false);
        }
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [activeSlug]);

  const launchAuthPopup = () => {
    setAuthStatus('listening');
    setReceivedPayload(null);
    setVerificationResult(null);

    const width = 480;
    const height = 660;
    const left = window.screenX + (window.outerWidth - width) / 2;
    const top = window.screenY + (window.outerHeight - height) / 2;

    const authUrl = `/auth?plugin=${encodeURIComponent(activeSlug)}&project=Framer_Canvas_Simulator`;

    const popup = window.open(
      authUrl,
      'qubtic_framer_auth',
      `width=${width},height=${height},left=${left},top=${top},status=no,menubar=no,toolbar=no`
    );

    if (!popup) {
      alert('Popup was blocked by your browser. Please allow popups for this site to test the Framer handshake.');
      setAuthStatus('idle');
    }
  };

  const samplePluginCode = `// =========================================================================
// QUBTIC AUTH CLIENT FOR FRAMER PLUGINS (TypeScript / JavaScript)
// Drop this directly into your Framer Plugin code assets or Framer component
// =========================================================================

export interface QubticUser {
  id: string;
  email: string;
  name?: string;
  plan: 'free' | 'pro' | 'enterprise';
  plugin_slug: string;
}

export class QubticFramerAuth {
  private pluginSlug: string;
  private backendUrl: string;

  constructor(pluginSlug = '${activeSlug}', backendUrl = 'https://qubtic.tech') {
    this.pluginSlug = pluginSlug;
    this.backendUrl = backendUrl;
  }

  /**
   * Opens the Qubtic external authentication popup and waits for handshake.
   */
  public async authenticate(options?: { framerProjectId?: string; framerUserId?: string }): Promise<{ token: string; user: QubticUser }> {
    return new Promise((resolve, reject) => {
      const width = 480;
      const height = 650;
      const left = window.screenX + (window.outerWidth - width) / 2;
      const top = window.screenY + (window.outerHeight - height) / 2;

      const url = new URL(\`\${this.backendUrl}/auth\`);
      url.searchParams.set('plugin', this.pluginSlug);
      if (options?.framerProjectId) url.searchParams.set('project', options.framerProjectId);
      if (options?.framerUserId) url.searchParams.set('framer_user', options.framerUserId);

      const popup = window.open(
        url.toString(),
        'qubtic_auth',
        \`width=\${width},height=\${height},left=\${left},top=\${top},status=no,menubar=no\`
      );

      if (!popup) {
        reject(new Error('Browser popup blocked. Please allow popups in Framer.'));
        return;
      }

      // Listen for the cross-window postMessage handshake
      const handler = (event: MessageEvent) => {
        if (event.data?.type === 'QUBTIC_AUTH_SUCCESS') {
          window.removeEventListener('message', handler);
          
          // Store token in Framer plugin storage or memory
          const { token, user } = event.data;
          resolve({ token, user });
        }
      };

      window.addEventListener('message', handler);
    });
  }

  /**
   * Verifies an existing token against the Qubtic backend.
   */
  public async verifyToken(token: string): Promise<{ valid: boolean; user?: QubticUser }> {
    const res = await fetch(\`\${this.backendUrl}/api/framer-auth/verify?token=\${encodeURIComponent(token)}&plugin=\${this.pluginSlug}\`);
    return await res.json();
  }
}

// Example Usage inside your Framer Plugin:
// const auth = new QubticFramerAuth('${activeSlug}');
// const session = await auth.authenticate({ framerProjectId: 'my-framer-site' });
// console.log('Authenticated member:', session.user.email);`;

  return (
    <div className="x-framer-auth-bridge-simulator-div-1">
      {/* Top Banner */}
      <div className="x-framer-auth-bridge-simulator-div-2">
        <div className="x-framer-auth-bridge-simulator-div-3" />
        <div className="x-framer-auth-bridge-simulator-div-4">
          <div>
            <div className="x-framer-auth-bridge-simulator-div-5">
              <Zap className="x-framer-auth-bridge-simulator-zap-6" />
              <span>Interactive Framer Plugin Handshake Simulator</span>
            </div>
            <h2 className="x-framer-auth-bridge-simulator-h2-7">
              Test Qubtic Auth Handshake Live
            </h2>
            <p className="x-framer-auth-bridge-simulator-p-8">
              Test how Framer marketplace plugins connect to the external Qubtic backend. Click the launch button below to open the external auth window, complete login, and observe real-time message broadcasting back to your plugin session.
            </p>
          </div>

          <div className="x-framer-auth-bridge-simulator-div-9">
            <Link
              href="https://app.qubtic.tech/products/framer/plugins/qube-auth"
              className="x-framer-auth-bridge-simulator-link-10"
            >
              Qube Auth Overview
            </Link>
            <Link
              href="https://app.qubtic.tech/docs/qube-auth"
              className="x-framer-auth-bridge-simulator-link-11"
            >
              <span>View API Docs</span>
              <ArrowRight className="x-framer-auth-bridge-simulator-zap-6" />
            </Link>
          </div>
        </div>
      </div>

      {/* Simulator Controls & Live Output */}
      <div className="x-framer-auth-bridge-simulator-div-12">
        {/* Left Column: Plugin Selector & Trigger */}
        <div className="x-framer-auth-bridge-simulator-div-13">
          <div className="x-framer-auth-bridge-simulator-div-14">
            <h3 className="x-framer-auth-bridge-simulator-h3-15">
              <Laptop className="x-framer-auth-bridge-simulator-laptop-16" />
              <span>1. Choose Target Plugin</span>
            </h3>

            <div className="x-framer-auth-bridge-simulator-div-17">
              {Object.values(REGISTERED_PLUGINS).map((p) => (
                <button
                  key={p.slug}
                  type="button"
                  onClick={() => {
                    setSelectedPlugin(p.slug);
                    setAuthStatus('idle');
                  }}
                  className={`x-framer-auth-bridge-simulator-button-18 ${
                    selectedPlugin === p.slug
                      ? 'x-framer-auth-bridge-simulator-button-19'
                      : 'x-framer-auth-bridge-simulator-button-20'
                  }`}
                >
                  <div className="x-framer-auth-bridge-simulator-div-9">
                    <div className="x-framer-auth-bridge-simulator-div-21">
                      <Image
                        src={p.logo}
                        alt={p.name}
                        width={28}
                        height={28}
                        className="x-framer-auth-bridge-simulator-image-22"
                      />
                    </div>
                    <div>
                      <div className="x-framer-auth-bridge-simulator-div-23">
                        <span>{p.name}</span>
                        <span className="x-framer-auth-bridge-simulator-span-24">
                          {p.slug}
                        </span>
                      </div>
                      <p className="x-framer-auth-bridge-simulator-p-25">{p.tagline}</p>
                    </div>
                  </div>
                  {selectedPlugin === p.slug && (
                    <CheckCircle2 className="x-framer-auth-bridge-simulator-check-circle2-26" />
                  )}
                </button>
              ))}

              {/* Custom future plugin */}
              <button
                type="button"
                onClick={() => setSelectedPlugin('custom')}
                className={`x-framer-auth-bridge-simulator-button-18 ${
                  selectedPlugin === 'custom'
                    ? 'x-framer-auth-bridge-simulator-button-19'
                    : 'x-framer-auth-bridge-simulator-button-20'
                }`}
              >
                <div>
                  <div className="x-framer-auth-bridge-simulator-div-23">
                    <span>Future Plugin (Dynamic Slug)</span>
                    <span className="x-framer-auth-bridge-simulator-span-27">
                      Extensible
                    </span>
                  </div>
                  <p className="x-framer-auth-bridge-simulator-p-25">Test any unreleased plugin slug</p>
                </div>
                {selectedPlugin === 'custom' && (
                  <CheckCircle2 className="x-framer-auth-bridge-simulator-check-circle2-26" />
                )}
              </button>
            </div>

            {selectedPlugin === 'custom' && (
              <div className="animate-fadeIn x-framer-auth-bridge-simulator-div-28">
                <label className="x-framer-auth-bridge-simulator-label-29">
                  Custom Plugin Slug
                </label>
                <input
                  type="text"
                  value={customSlug}
                  onChange={(e) => setCustomSlug(e.target.value)}
                  placeholder="e.g. crestbar or qube-forms"
                  className="x-framer-auth-bridge-simulator-input-30"
                />
              </div>
            )}

            {/* Launch Button */}
            <button
              type="button"
              onClick={launchAuthPopup}
              className="x-framer-auth-bridge-simulator-button-31"
            >
              <Play className="x-framer-auth-bridge-simulator-play-32" />
              <span>Launch Auth Popup for {activeSlug}</span>
            </button>

            <p className="x-framer-auth-bridge-simulator-p-33">
              Opens <code className="x-framer-auth-bridge-simulator-code-34">/auth?plugin={activeSlug}</code> in a 480×660 Framer modal popup.
            </p>
          </div>
        </div>

        {/* Right Column: Live Event Inspector & Verified Session */}
        <div className="x-framer-auth-bridge-simulator-div-35">
          <div className="x-framer-auth-bridge-simulator-div-36">
            <div>
              <div className="x-framer-auth-bridge-simulator-div-37">
                <h3 className="x-framer-auth-bridge-simulator-h3-38">
                  <Terminal className="x-framer-auth-bridge-simulator-laptop-16" />
                  <span>2. Live Framer Plugin Session Listener</span>
                </h3>

                <div className="x-framer-auth-bridge-simulator-div-39">
                  <span
                    className={`x-framer-auth-bridge-simulator-span-40 ${
                      authStatus === 'authenticated'
                        ? 'x-framer-auth-bridge-simulator-span-41'
                        : authStatus === 'listening'
                        ? 'x-framer-auth-bridge-simulator-span-42'
                        : 'x-framer-auth-bridge-simulator-span-43'
                    }`}
                  />
                  <span className="x-framer-auth-bridge-simulator-span-44">
                    {authStatus}
                  </span>
                </div>
              </div>

              {/* Status Message */}
              {authStatus === 'idle' && (
                <div className="x-framer-auth-bridge-simulator-div-45">
                  <Laptop className="x-framer-auth-bridge-simulator-laptop-46" />
                  <p className="x-framer-auth-bridge-simulator-p-47">
                    No active auth session
                  </p>
                  <p className="x-framer-auth-bridge-simulator-p-48">
                    Click &quot;Launch Auth Popup&quot; to simulate a user connecting their account inside Framer.
                  </p>
                </div>
              )}

              {authStatus === 'listening' && (
                <div className="x-framer-auth-bridge-simulator-div-49">
                  <RefreshCw className="x-framer-auth-bridge-simulator-refresh-cw-50" />
                  <p className="x-framer-auth-bridge-simulator-p-51">
                    Listening for <code className="x-framer-auth-bridge-simulator-code-52">QUBTIC_AUTH_SUCCESS</code> event...
                  </p>
                  <p className="x-framer-auth-bridge-simulator-p-53">
                    Complete sign in inside the popup window to broadcast session back to this parent.
                  </p>
                </div>
              )}

              {authStatus === 'authenticated' && receivedPayload && (
                <div className="animate-fadeIn x-framer-auth-bridge-simulator-div-54">
                  {/* Verified Header */}
                  <div className="x-framer-auth-bridge-simulator-div-55">
                    <div className="x-framer-auth-bridge-simulator-div-9">
                      <CheckCircle2 className="x-framer-auth-bridge-simulator-check-circle2-56" />
                      <div>
                        <div className="x-framer-auth-bridge-simulator-div-57">
                          Framer Handshake Received!
                        </div>
                        <div className="x-framer-auth-bridge-simulator-div-58">
                          User: <strong className="x-framer-auth-bridge-simulator-code-52">{receivedPayload.user?.email}</strong> ({receivedPayload.user?.plan} plan)
                        </div>
                      </div>
                    </div>
                    <span className="x-framer-auth-bridge-simulator-span-59">
                      Plugin: {receivedPayload.plugin}
                    </span>
                  </div>

                  {/* Backend Verification Pill */}
                  <div className="x-framer-auth-bridge-simulator-div-60">
                    <div className="x-framer-auth-bridge-simulator-div-61">
                      <span className="x-framer-auth-bridge-simulator-span-62">
                        <Database className="x-framer-auth-bridge-simulator-database-63" />
                        <span>Backend Verification:</span>
                      </span>
                      {isVerifying ? (
                        <span className="x-framer-auth-bridge-simulator-span-64">
                          <RefreshCw className="x-framer-auth-bridge-simulator-refresh-cw-65" />
                          <span>Verifying token...</span>
                        </span>
                      ) : verificationResult?.valid ? (
                        <span className="x-framer-auth-bridge-simulator-span-66">
                          <Check className="x-framer-auth-bridge-simulator-zap-6" />
                          <span>200 OK — Valid Active Session</span>
                        </span>
                      ) : (
                        <span className="x-framer-auth-bridge-simulator-span-67">Failed Verification</span>
                      )}
                    </div>
                    <div className="x-framer-auth-bridge-simulator-div-68">
                      Token: <span className="x-framer-auth-bridge-simulator-span-69">{receivedPayload.token}</span>
                    </div>
                  </div>

                  {/* Raw Event Payload Viewer */}
                  <div>
                    <div className="x-framer-auth-bridge-simulator-div-70">
                      Raw Window Message Payload:
                    </div>
                    <pre className="x-framer-auth-bridge-simulator-pre-71">
                      {JSON.stringify(receivedPayload, null, 2)}
                    </pre>
                  </div>
                </div>
              )}
            </div>

            {/* Quick reset */}
            {authStatus === 'authenticated' && (
              <button
                type="button"
                onClick={() => setAuthStatus('idle')}
                className="x-framer-auth-bridge-simulator-button-72"
              >
                Clear Simulator Session & Run Again
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Code Snippet for Framer Plugin Developers */}
      <div className="x-framer-auth-bridge-simulator-div-73">
        <div className="x-framer-auth-bridge-simulator-div-74">
          <div>
            <h3 className="x-framer-auth-bridge-simulator-h3-75">
              <FileCode className="x-framer-auth-bridge-simulator-laptop-16" />
              <span>Framer Plugin Integration SDK Code</span>
            </h3>
            <p className="x-framer-auth-bridge-simulator-p-53">
              Copy and paste this helper into your Framer Plugin&apos;s code asset to trigger the external Qubtic Auth flow.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              navigator.clipboard.writeText(samplePluginCode);
              setCopiedSnippet(true);
              setTimeout(() => setCopiedSnippet(false), 2000);
            }}
            className="x-framer-auth-bridge-simulator-button-76"
          >
            {copiedSnippet ? <Check className="x-framer-auth-bridge-simulator-check-77" /> : <Copy className="x-framer-auth-bridge-simulator-zap-6" />}
            <span>{copiedSnippet ? 'Snippet Copied!' : 'Copy Framer Plugin SDK'}</span>
          </button>
        </div>

        <pre className="x-framer-auth-bridge-simulator-pre-78">
          {samplePluginCode}
        </pre>
      </div>
    </div>
  );
}
