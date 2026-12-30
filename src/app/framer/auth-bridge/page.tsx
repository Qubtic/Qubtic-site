import './page.styles.css';
import type { Metadata } from 'next';
import FramerAuthBridgeSimulator from '@/components/framer/auth/FramerAuthBridgeSimulator';

export const metadata: Metadata = {
  title: 'Framer Plugin Auth Bridge & Simulator — Qubtic',
  description:
    'Test external authentication handshakes for Framer Marketplace plugins with live cross-window postMessage inspection.',
};

export default function FramerAuthBridgePage() {
  return (
    <div className="x-framer-auth-bridge-page-div-1">
      <FramerAuthBridgeSimulator />
    </div>
  );
}
