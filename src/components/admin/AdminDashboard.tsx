'use client';
import './AdminDashboard.styles.css';

import PluginDashboard from './PluginDashboard';
import { useState, useEffect, useMemo } from 'react';
import Image from 'next/image';
import {
  LayoutDashboard,
  Briefcase,
  Layers,
  Tag,
  FileText,
  Sliders,
  LogOut,
  ExternalLink,
  Plus,
  Trash2,
  Edit,
  Check,
  X,
  RefreshCw,
  Save,
  ShieldAlert,
  Sparkles,
  FolderOpen,
  Globe,
  Zap,
  Inbox,
  Users,
  Mail,
  Search,
  Send,
  Package,
  LockKeyhole,
} from 'lucide-react';
import { ProjectItem, ServiceItem, PricingData, PricingPlan, BlogPostItem, SiteSettings, InquiryItem, AdminUserItem } from '@/lib/store';
import { FramerUserRecord } from '@/lib/framer-auth';
import { REGISTERED_PLUGINS } from '@/lib/plugins-registry';
import { CloudinaryUploader } from './CloudinaryUploader';
import { MediaLibraryModal } from './MediaLibraryModal';
import { MarkdownEditor } from './MarkdownEditor';
import { CustomSelect } from '@/components/ui/CustomSelect';
import { TechLoader } from '@/components/ui/TechLoader';

const PROJECT_CATEGORY_OPTIONS = [
  { value: 'website', label: 'Web Development (website)', description: 'Custom Next.js & React Applications' },
  { value: 'saas', label: 'SaaS Product (saas)', description: 'Cloud Software & Platforms' },
  { value: 'shopify', label: 'Shopify App (shopify)', description: 'E-commerce Apps & Custom Storefronts' },
  { value: 'framer', label: 'Framer Website (framer)', description: 'Interactive Framer Websites & CMS' },
];

interface AdminDashboardProps {
  onLogout: () => void;
}

export default function AdminDashboard({ onLogout }: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'projects' | 'services' | 'pricing' | 'blog' | 'inquiries' | 'media' | 'settings' | 'framer_users' | 'plugins'>('overview');

  // Data States
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [pricing, setPricing] = useState<PricingData>({ web: [], saas: [], shopify: [], framer: [] });
  const [blogPosts, setBlogPosts] = useState<BlogPostItem[]>([]);
  const [inquiries, setInquiries] = useState<InquiryItem[]>([]);
  const [adminUsers, setAdminUsers] = useState<AdminUserItem[]>([]);
  const [currentUser, setCurrentUser] = useState<{ name: string; email: string; role?: string } | null>(null);
  const [settings, setSettings] = useState<SiteSettings | null>(null);

  // Framer Users State
  const [framerUsers, setFramerUsers] = useState<Omit<FramerUserRecord, 'auth_token' | 'metadata'>[]>([]);
  const [framerStats, setFramerStats] = useState({
    total: 0,
    qubeAuth: 0,
    frameDrop: 0,
    whatsappCommerce: 0,
    telegramCommerce: 0,
    proCount: 0,
    activeToday: 0,
  });
  const [framerPluginFilter, setFramerPluginFilter] = useState<string>('all');
  const [framerSearchQuery, setFramerSearchQuery] = useState('');

  // Dynamic Plugin Filter Options & Counts
  const dynamicPluginFilters = useMemo(() => {
    const pluginMap = new Map<string, { slug: string; name: string; count: number }>();

    // 1. Seed from registered plugins catalog
    Object.values(REGISTERED_PLUGINS).forEach((p) => {
      if (p.slug && !pluginMap.has(p.slug)) {
        pluginMap.set(p.slug, {
          slug: p.slug,
          name: p.name || p.shortName || p.slug,
          count: 0,
        });
      }
    });

    // 2. Discover from actual user records and calculate counts
    framerUsers.forEach((u) => {
      const slug = u.plugin_slug || 'unknown';
      const existing = pluginMap.get(slug);
      if (existing) {
        existing.count += 1;
      } else {
        const fallbackName = u.plugin_name || slug.split('-').map((s) => s.charAt(0).toUpperCase() + s.slice(1)).join(' ');
        pluginMap.set(slug, {
          slug,
          name: fallbackName,
          count: 1,
        });
      }
    });

    // Sort: plugins with users first (by count descending), then alphabetically
    return Array.from(pluginMap.values()).sort((a, b) => {
      if (a.count > 0 && b.count === 0) return -1;
      if (b.count > 0 && a.count === 0) return 1;
      if (b.count !== a.count) return b.count - a.count;
      return a.name.localeCompare(b.name);
    });
  }, [framerUsers]);

  const filteredFramerUsers = useMemo(() => {
    return framerUsers.filter((u) => {
      if (framerPluginFilter !== 'all' && u.plugin_slug !== framerPluginFilter) return false;
      if (framerSearchQuery.trim()) {
        const q = framerSearchQuery.toLowerCase().trim();
        const matchesEmail = Boolean(u.email?.toLowerCase().includes(q));
        const matchesName = Boolean(u.name && u.name.toLowerCase().includes(q));
        const matchesSlug = Boolean(u.plugin_slug && u.plugin_slug.toLowerCase().includes(q));
        const matchesPluginName = Boolean(u.plugin_name && u.plugin_name.toLowerCase().includes(q));
        const matchesPlan = Boolean(u.plan && u.plan.toLowerCase().includes(q));
        return matchesEmail || matchesName || matchesSlug || matchesPluginName || matchesPlan;
      }
      return true;
    });
  }, [framerUsers, framerPluginFilter, framerSearchQuery]);

  // Status & Feedback
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  // Modal / Form States
  const [editingProject, setEditingProject] = useState<Partial<ProjectItem> | null>(null);
  const [isCustomCategoryInput, setIsCustomCategoryInput] = useState(false);
  const [editingService, setEditingService] = useState<Partial<ServiceItem> | null>(null);
  const [editingPricingCategory, setEditingPricingCategory] = useState<'web' | 'saas' | 'shopify' | 'framer'>('web');
  const [editingPricingPlan, setEditingPricingPlan] = useState<{ plan: Partial<PricingPlan>; index: number } | null>(null);
  const [editingBlogPost, setEditingBlogPost] = useState<Partial<BlogPostItem> | null>(null);
  // The slug of the article being edited, or null for a new one. An article keeps its address once saved.
  const [savedBlogSlug, setSavedBlogSlug] = useState<string | null>(null);

  const showFeedback = (type: 'success' | 'error', message: string) => {
    setFeedback({ type, message });
    setTimeout(() => setFeedback(null), 4000);
  };

  // Load All Store Data
  const fetchAllData = async () => {
    setLoading(true);
    try {
      const [projRes, servRes, priceRes, blogRes, inqRes, authRes, usersRes, setRes, framerRes] = await Promise.all([
        fetch('/api/admin/projects'),
        fetch('/api/admin/services'),
        fetch('/api/admin/pricing'),
        fetch('/api/admin/blog'),
        fetch('/api/admin/inquiries'),
        fetch('/api/auth/check'),
        fetch('/api/admin/users'),
        fetch('/api/admin/settings'),
        fetch('/api/framer-auth/users'),
      ]);

      if (projRes.ok) setProjects(await projRes.json());
      if (servRes.ok) setServices(await servRes.json());
      if (priceRes.ok) setPricing(await priceRes.json());
      if (blogRes.ok) setBlogPosts(await blogRes.json());
      if (inqRes.ok) setInquiries(await inqRes.json());
      if (authRes.ok) {
        const authData = await authRes.json();
        if (authData.user) setCurrentUser(authData.user);
      }
      if (usersRes.ok) setAdminUsers(await usersRes.json());
      if (setRes.ok) setSettings(await setRes.json());
      if (framerRes.ok) {
        const fData = await framerRes.json();
        if (fData.success) {
          setFramerUsers(fData.users || []);
          if (fData.stats) setFramerStats(fData.stats);
        }
      }
    } catch {
      showFeedback('error', 'Failed to sync live database');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let ignore = false;
    async function initData() {
      try {
        const [projRes, servRes, priceRes, blogRes, inqRes, authRes, usersRes, setRes, framerRes] = await Promise.all([
          fetch('/api/admin/projects'),
          fetch('/api/admin/services'),
          fetch('/api/admin/pricing'),
          fetch('/api/admin/blog'),
          fetch('/api/admin/inquiries'),
          fetch('/api/auth/check'),
          fetch('/api/admin/users'),
          fetch('/api/admin/settings'),
          fetch('/api/framer-auth/users'),
        ]);

        if (ignore) return;
        if (projRes.ok) setProjects(await projRes.json());
        if (servRes.ok) setServices(await servRes.json());
        if (priceRes.ok) setPricing(await priceRes.json());
        if (blogRes.ok) setBlogPosts(await blogRes.json());
        if (inqRes.ok) setInquiries(await inqRes.json());
        if (authRes.ok) {
          const authData = await authRes.json();
          if (authData.user) setCurrentUser(authData.user);
        }
        if (usersRes.ok) setAdminUsers(await usersRes.json());
        if (setRes.ok) setSettings(await setRes.json());
        if (framerRes.ok) {
          const fData = await framerRes.json();
          if (fData.success) {
            setFramerUsers(fData.users || []);
            if (fData.stats) setFramerStats(fData.stats);
          }
        }
      } catch {
        if (!ignore) {
          showFeedback('error', 'Failed to sync live database');
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    initData();
    return () => {
      ignore = true;
    };
  }, []);

  // --- PROJECT ACTIONS ---
  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProject?.title || !editingProject?.slug) return;

    try {
      const res = await fetch('/api/admin/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          category: 'website',
          client: 'Client Name',
          year: '2026',
          shortDescription: '',
          challenge: '',
          solution: '',
          techStack: ['Next.js', 'React'],
          ...editingProject,
        }),
      });

      if (res.ok) {
        showFeedback('success', 'Project case study saved live!');
        setEditingProject(null);
        fetchAllData();
      }
    } catch {
      showFeedback('error', 'Failed to save project');
    }
  };

  const handleDeleteProject = async (slug: string) => {
    if (!confirm(`Are you sure you want to delete project "${slug}"?`)) return;
    try {
      const res = await fetch('/api/admin/projects', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ slug }),
      });
      if (res.ok) {
        showFeedback('success', 'Project deleted');
        fetchAllData();
      }
    } catch {
      showFeedback('error', 'Failed to delete project');
    }
  };

  // --- SERVICE ACTIONS ---
  const handleSaveService = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingService?.title || !editingService?.slug) return;

    try {
      const res = await fetch('/api/admin/services', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          icon: 'Globe',
          shortDescription: '',
          longDescription: '',
          features: [],
          ...editingService,
        }),
      });

      if (res.ok) {
        showFeedback('success', 'Service capability updated!');
        setEditingService(null);
        fetchAllData();
      }
    } catch {
      showFeedback('error', 'Failed to save service');
    }
  };

  const handleDeleteService = async (slug: string) => {
    if (!confirm(`Delete service offering "${slug}"?`)) return;
    try {
      const res = await fetch('/api/admin/services', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ slug }),
      });
      if (res.ok) {
        showFeedback('success', 'Service deleted');
        fetchAllData();
      }
    } catch {
      showFeedback('error', 'Failed to delete service');
    }
  };

  // --- PRICING ACTIONS ---
  const handleSavePricingPlan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPricingPlan) return;

    const categoryPlans = [...(pricing[editingPricingCategory] || [])];
    if (editingPricingPlan.index >= 0) {
      categoryPlans[editingPricingPlan.index] = editingPricingPlan.plan as PricingPlan;
    } else {
      categoryPlans.push(editingPricingPlan.plan as PricingPlan);
    }

    const updatedPricing = { ...pricing, [editingPricingCategory]: categoryPlans };

    try {
      const res = await fetch('/api/admin/pricing', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedPricing),
      });

      if (res.ok) {
        showFeedback('success', 'Pricing plans saved!');
        setEditingPricingPlan(null);
        fetchAllData();
      }
    } catch {
      showFeedback('error', 'Failed to save pricing plan');
    }
  };

  const handleDeletePricingPlan = async (category: keyof PricingData, index: number) => {
    if (!confirm('Delete this pricing plan?')) return;
    const categoryPlans = [...(pricing[category] || [])];
    categoryPlans.splice(index, 1);
    const updatedPricing = { ...pricing, [category]: categoryPlans };

    try {
      const res = await fetch('/api/admin/pricing', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedPricing),
      });
      if (res.ok) {
        showFeedback('success', 'Pricing plan deleted');
        fetchAllData();
      }
    } catch {
      showFeedback('error', 'Failed to delete pricing plan');
    }
  };

  // --- BLOG POST ACTIONS ---
  const handleSaveBlogPost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingBlogPost?.title || !editingBlogPost?.slug) return;
    if (!savedBlogSlug && blogPosts.some((post) => post.slug === editingBlogPost.slug)) {
      showFeedback('error', 'An article with this slug already exists');
      return;
    }

    try {
      const res = await fetch('/api/admin/blog', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          category: 'Engineering',
          readingTime: '5 min read',
          date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
          excerpt: '',
          content: '',
          ...editingBlogPost,
        }),
      });

      if (res.ok) {
        showFeedback('success', 'Blog article published!');
        setEditingBlogPost(null);
        fetchAllData();
      } else {
        showFeedback('error', (await res.json()).error || 'Failed to save blog post');
      }
    } catch {
      showFeedback('error', 'Failed to save blog post');
    }
  };

  const handleDeleteBlogPost = async (slug: string) => {
    if (!confirm(`Are you sure you want to delete blog post "${slug}"?`)) return;
    try {
      const res = await fetch('/api/admin/blog', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ slug }),
      });
      if (res.ok) {
        showFeedback('success', 'Blog post deleted');
        fetchAllData();
      } else {
        showFeedback('error', (await res.json()).error || 'Failed to delete blog post');
      }
    } catch {
      showFeedback('error', 'Failed to delete blog post');
    }
  };

  // --- INQUIRY ACTIONS ---
  const handleDeleteInquiry = async (id: string) => {
    if (!confirm('Are you sure you want to delete this client inquiry?')) return;
    try {
      const res = await fetch('/api/admin/inquiries', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id }),
      });
      if (res.ok) {
        showFeedback('success', 'Inquiry deleted');
        fetchAllData();
      }
    } catch {
      showFeedback('error', 'Failed to delete inquiry');
    }
  };

  // --- SITE SETTINGS ACTIONS ---
  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;

    try {
      const res = await fetch('/api/admin/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings),
      });

      if (res.ok) {
        showFeedback('success', 'Site settings & customizations saved live to Supabase!');
        fetchAllData();
      }
    } catch {
      showFeedback('error', 'Failed to save settings');
    }
  };

  // --- FRAMER USER ACTIONS ---
  const handleDeleteFramerUser = async (id: string) => {
    if (!confirm('Are you sure you want to revoke and delete this Framer user session?')) return;
    try {
      const res = await fetch(`/api/framer-auth/users?id=${encodeURIComponent(id)}`, { method: 'DELETE' });
      if (res.ok) {
        showFeedback('success', 'Framer user revoked & deleted');
        fetchAllData();
      }
    } catch {
      showFeedback('error', 'Failed to delete Framer user');
    }
  };

  const navTabs = [
    { id: 'plugins', label: 'Plugins & payments', icon: ShieldAlert },
    { id: 'overview', label: 'Overview & Stats', icon: LayoutDashboard },
    { id: 'framer_users', label: 'Framer Users', icon: Users, count: framerUsers.length },
    { id: 'projects', label: 'Projects Manager', icon: Briefcase, count: projects.length },
    { id: 'services', label: 'Services Manager', icon: Layers, count: services.length },
    { id: 'pricing', label: 'Pricing Plans', icon: Tag },
    { id: 'blog', label: 'Blog & Articles', icon: FileText, count: blogPosts.length },
    { id: 'inquiries', label: 'Client Inquiries', icon: Inbox, count: inquiries.length },
    { id: 'media', label: 'Cloudinary Media', icon: FolderOpen },
    { id: 'settings', label: 'Full Site Customizer', icon: Sliders },
  ];

  return (
    <div className="x-admin-dashboard-div-1">
      {/* Top Notification Toast */}
      {feedback && (
        <div
          className={`animate-in fade-in slide-in-from-top-4 x-admin-dashboard-div-2 ${
            feedback.type === 'success'
              ? 'x-admin-dashboard-div-3'
              : 'x-admin-dashboard-div-4'
          }`}
        >
          {feedback.type === 'success' ? <Check className="x-admin-dashboard-check-5" /> : <ShieldAlert className="x-admin-dashboard-shield-alert-6" />}
          <span>{feedback.message}</span>
        </div>
      )}

      {/* LEFT FIXED SIDEBAR NAVIGATION */}
      <aside className="x-admin-dashboard-aside-7">
        <div className="x-admin-dashboard-div-8">
          {/* Studio Brand Header */}
          <div className="x-admin-dashboard-div-9">
            <div className="x-admin-dashboard-div-10">
              <Image
                src="/images/brand/qubtic-white.png"
                alt="Qubtic"
                width={1608}
                height={978}
                priority
                className="x-admin-dashboard-image-11"
              />
            </div>
            <div className="x-admin-dashboard-div-12">
              <span className="x-admin-dashboard-span-13">
                <span className="x-admin-dashboard-span-14"></span>
                <span className="x-admin-dashboard-span-15"></span>
              </span>
              <span>Live DB</span>
            </div>
          </div>

          <div className="x-admin-dashboard-div-16" />

          {/* Navigation Links */}
          <nav className="x-admin-dashboard-nav-17">
            {navTabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as typeof activeTab)}
                  className={`x-admin-dashboard-button-18 ${
                    isActive
                      ? 'x-admin-dashboard-button-19'
                      : 'x-admin-dashboard-button-20'
                  }`}
                >
                  <div className="x-admin-dashboard-div-21">
                    <Icon className={`x-admin-dashboard-shield-alert-6 ${isActive ? 'x-admin-dashboard-icon-22' : 'x-admin-dashboard-icon-23'}`} />
                    <span>{tab.label}</span>
                  </div>
                  {typeof tab.count === 'number' && (
                    <span
                      className={`x-admin-dashboard-span-24 ${
                        isActive ? 'x-admin-dashboard-span-25' : 'x-admin-dashboard-span-26'
                      }`}
                    >
                      {tab.count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer User Info & Quick Actions */}
        <div className="x-admin-dashboard-div-27">
          <div className="x-admin-dashboard-div-28">
            <p className="x-admin-dashboard-p-29">Authenticated Admin</p>
            <p className="x-admin-dashboard-p-30">{currentUser?.name || 'Admin'}</p>
            <p className="x-admin-dashboard-p-31">{currentUser?.email || 'admin@qubtic.tech'}</p>
          </div>

          <div className="x-admin-dashboard-div-32">
            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              className="x-admin-dashboard-a-33"
            >
              <span>Preview Site</span>
              <ExternalLink className="x-admin-dashboard-external-link-34" />
            </a>
            <button
              onClick={onLogout}
              className="x-admin-dashboard-button-35"
              title="Logout"
            >
              <LogOut className="x-admin-dashboard-shield-alert-6" />
            </button>
          </div>
        </div>
      </aside>

      {/* MAIN WORKSPACE CONTENT AREA (FULL WIDTH) */}
      <main className="x-admin-dashboard-main-36">
        {/* Top Header Bar */}
        <header className="x-admin-dashboard-header-37">
          <div>
            <h2 className="x-admin-dashboard-h2-38">
              <span>{navTabs.find((t) => t.id === activeTab)?.label}</span>
            </h2>
            <p className="x-admin-dashboard-p-39">
              Live Qubtic Studio CMS · Changes publish instantly to the production site
            </p>
          </div>

          <div className="x-admin-dashboard-div-21">
            <button
              onClick={fetchAllData}
              className="x-admin-dashboard-button-40"
              title="Refresh Data"
            >
              {loading ? (
                <TechLoader size="inline" text="Syncing" />
              ) : (
                <>
                  <RefreshCw className="x-admin-dashboard-refresh-cw-41" />
                  <span>Sync</span>
                </>
              )}
            </button>

            {activeTab === 'projects' && (
              <button
                onClick={() => {
                  setIsCustomCategoryInput(false);
                  setEditingProject({
                    title: '',
                    slug: '',
                    category: 'website',
                    client: '',
                    year: '2026',
                    metric: '',
                    shortDescription: '',
                    challenge: '',
                    solution: '',
                    techStack: ['Next.js', 'React'],
                  });
                }}
                className="x-admin-dashboard-button-42"
              >
                <Plus className="x-admin-dashboard-check-5" />
                <span>Add Project</span>
              </button>
            )}

            {activeTab === 'services' && (
              <button
                onClick={() =>
                  setEditingService({
                    title: '',
                    slug: '',
                    icon: 'Globe',
                    shortDescription: '',
                    longDescription: '',
                    features: ['Expressive Web Design', 'Responsive UI', 'SEO Optimization'],
                  })
                }
                className="x-admin-dashboard-button-42"
              >
                <Plus className="x-admin-dashboard-check-5" />
                <span>Add Service</span>
              </button>
            )}

            {activeTab === 'blog' && (
              <button
                onClick={() => {
                  setSavedBlogSlug(null);
                  setEditingBlogPost({
                    title: '',
                    slug: '',
                    excerpt: '',
                    content: '',
                    category: 'Web Engineering',
                    readingTime: '5 min read',
                    date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
                  });
                }}
                className="x-admin-dashboard-button-42"
              >
                <Plus className="x-admin-dashboard-check-5" />
                <span>Create Article</span>
              </button>
            )}
          </div>
        </header>

        {/* WORKSPACE BODY */}
        <div className="admin-workspace-content">
          {/* 1. OVERVIEW TAB */}
          {activeTab === 'plugins' && <PluginDashboard />}
          {activeTab === 'overview' && (
            <div className="x-admin-dashboard-div-43">
              {/* Stat Metric Cards Grid */}
              <div className="x-admin-dashboard-div-44">
                <div
                  onClick={() => setActiveTab('projects')}
                  className="group x-admin-dashboard-div-45"
                >
                  <div className="x-admin-dashboard-div-46">
                    <span className="x-admin-dashboard-span-47">Projects</span>
                    <div className="x-admin-dashboard-div-48">
                      <Briefcase className="x-admin-dashboard-briefcase-49" />
                    </div>
                  </div>
                  <div className="x-admin-dashboard-div-50">{projects.length}</div>
                  <p className="x-admin-dashboard-p-51">Active portfolio case studies</p>
                </div>

                <div
                  onClick={() => setActiveTab('services')}
                  className="group x-admin-dashboard-div-45"
                >
                  <div className="x-admin-dashboard-div-46">
                    <span className="x-admin-dashboard-span-47">Services</span>
                    <div className="x-admin-dashboard-div-48">
                      <Layers className="x-admin-dashboard-briefcase-49" />
                    </div>
                  </div>
                  <div className="x-admin-dashboard-div-50">{services.length}</div>
                  <p className="x-admin-dashboard-p-51">Offered capabilities</p>
                </div>

                <div
                  onClick={() => setActiveTab('pricing')}
                  className="group x-admin-dashboard-div-45"
                >
                  <div className="x-admin-dashboard-div-46">
                    <span className="x-admin-dashboard-span-47">Pricing Tiers</span>
                    <div className="x-admin-dashboard-div-48">
                      <Tag className="x-admin-dashboard-briefcase-49" />
                    </div>
                  </div>
                  <div className="x-admin-dashboard-div-50">
                    {Object.values(pricing).reduce((acc, curr) => acc + curr.length, 0)}
                  </div>
                  <p className="x-admin-dashboard-p-51">Across 4 service tiers</p>
                </div>

                <div
                  onClick={() => setActiveTab('blog')}
                  className="group x-admin-dashboard-div-45"
                >
                  <div className="x-admin-dashboard-div-46">
                    <span className="x-admin-dashboard-span-47">Blog Articles</span>
                    <div className="x-admin-dashboard-div-48">
                      <FileText className="x-admin-dashboard-briefcase-49" />
                    </div>
                  </div>
                  <div className="x-admin-dashboard-div-50">{blogPosts.length}</div>
                  <p className="x-admin-dashboard-p-51">Published insights</p>
                </div>
              </div>

              {/* Banner */}
              <div className="x-admin-dashboard-div-52">
                <Sparkles className="x-admin-dashboard-sparkles-53" />
                <div className="x-admin-dashboard-div-54">
                  <div className="x-admin-dashboard-div-55">
                    <Zap className="x-admin-dashboard-zap-56" />
                    <span>Studio Control Panel</span>
                  </div>
                  <h2 className="x-admin-dashboard-h2-57">
                    Full Live Customization & Markdown System Enabled
                  </h2>
                  <p className="x-admin-dashboard-p-58">
                    Manage portfolio case studies, edit services, update pricing tables, write blog posts with live Markdown preview, and manage Cloudinary media assets seamlessly.
                  </p>
                  <div className="x-admin-dashboard-div-59">
                    <button
                      onClick={() => setActiveTab('projects')}
                      className="x-admin-dashboard-button-60"
                    >
                      + Add New Project
                    </button>
                    <button
                      onClick={() => setActiveTab('blog')}
                      className="x-admin-dashboard-button-61"
                    >
                      Write Markdown Article
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 2. PROJECTS MANAGER TAB */}
          {activeTab === 'projects' && (
            <div className="x-admin-dashboard-div-8">
              {editingProject && (
                <form onSubmit={handleSaveProject} className="x-admin-dashboard-form-62">
                  <div className="x-admin-dashboard-div-63">
                    <h3 className="x-admin-dashboard-h3-64">
                      <Briefcase className="x-admin-dashboard-briefcase-65" />
                      <span>{editingProject.slug ? 'Edit Case Study' : 'Create New Project'}</span>
                    </h3>
                    <button type="button" onClick={() => setEditingProject(null)} className="x-admin-dashboard-button-66">
                      <X className="x-admin-dashboard-briefcase-49" />
                    </button>
                  </div>

                  <div className="x-admin-dashboard-div-67">
                    <div>
                      <label className="x-admin-dashboard-label-68">Project Title</label>
                      <input
                        type="text"
                        required
                        value={editingProject.title || ''}
                        onChange={(e) => setEditingProject({ ...editingProject, title: e.target.value })}
                        className="x-admin-dashboard-input-69"
                        placeholder="e.g. NextHub E-Commerce"
                      />
                    </div>
                    <div>
                      <label className="x-admin-dashboard-label-68">URL Slug</label>
                      <input
                        type="text"
                        required
                        value={editingProject.slug || ''}
                        onChange={(e) => setEditingProject({ ...editingProject, slug: e.target.value })}
                        className="x-admin-dashboard-input-69"
                        placeholder="e.g. nexthub"
                      />
                    </div>
                    <div>
                      <div className="x-admin-dashboard-div-70">
                        <label className="x-admin-dashboard-label-71">Category</label>
                        <button
                          type="button"
                          onClick={() => {
                            const nextState = !isCustomCategoryInput;
                            setIsCustomCategoryInput(nextState);
                            if (nextState) {
                              setEditingProject({ ...editingProject, category: '' });
                            } else {
                              setEditingProject({ ...editingProject, category: 'website' });
                            }
                          }}
                          className="x-admin-dashboard-button-72"
                        >
                          {isCustomCategoryInput ? '← Select Preset' : '+ Custom Category'}
                        </button>
                      </div>

                      {isCustomCategoryInput ? (
                        <input
                          type="text"
                          required
                          value={editingProject.category || ''}
                          onChange={(e) => setEditingProject({ ...editingProject, category: e.target.value })}
                          placeholder="e.g. Mobile App or AI Agent"
                          className="x-admin-dashboard-input-73"
                          autoFocus
                        />
                      ) : (
                        <CustomSelect
                          options={[
                            ...PROJECT_CATEGORY_OPTIONS,
                            ...projects
                              .map((p) => p.category)
                              .filter((cat) => cat && !PROJECT_CATEGORY_OPTIONS.some((opt) => opt.value === cat))
                              .filter((v, i, a) => a.indexOf(v) === i)
                              .map((cat) => ({
                                value: cat,
                                label: `${cat} (Custom)`,
                                description: `Existing custom category "${cat}"`,
                              })),
                          ]}
                          value={editingProject.category || 'website'}
                          onChange={(val) => setEditingProject({ ...editingProject, category: val })}
                        />
                      )}
                    </div>
                    <div>
                      <label className="x-admin-dashboard-label-68">Client Name</label>
                      <input
                        type="text"
                        value={editingProject.client || ''}
                        onChange={(e) => setEditingProject({ ...editingProject, client: e.target.value })}
                        className="x-admin-dashboard-input-69"
                        placeholder="e.g. NextHub Retail Inc."
                      />
                    </div>
                    <div>
                      <label className="x-admin-dashboard-label-68">Year</label>
                      <input
                        type="text"
                        value={editingProject.year || '2026'}
                        onChange={(e) => setEditingProject({ ...editingProject, year: e.target.value })}
                        className="x-admin-dashboard-input-69"
                      />
                    </div>
                    <div>
                      <label className="x-admin-dashboard-label-68">Key Metric Badge</label>
                      <input
                        type="text"
                        value={editingProject.metric || ''}
                        onChange={(e) => setEditingProject({ ...editingProject, metric: e.target.value })}
                        className="x-admin-dashboard-input-69"
                        placeholder="e.g. +150% Conversion"
                      />
                    </div>
                    <div className="x-admin-dashboard-div-74">
                      <label className="x-admin-dashboard-label-68">
                        Live Demo / Preview Link (Optional)
                      </label>
                      <div className="x-admin-dashboard-div-75">
                        <Globe className="x-admin-dashboard-globe-76" />
                        <input
                          type="url"
                          value={editingProject.liveUrl || ''}
                          onChange={(e) => setEditingProject({ ...editingProject, liveUrl: e.target.value })}
                          className="x-admin-dashboard-input-77"
                          placeholder="e.g. https://pixelstudio.agency or https://demo.app"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="x-admin-dashboard-label-68">Short Description / Summary</label>
                    <textarea
                      rows={2}
                      value={editingProject.shortDescription || ''}
                      onChange={(e) => setEditingProject({ ...editingProject, shortDescription: e.target.value })}
                      className="x-admin-dashboard-input-69"
                    />
                  </div>

                  <div>
                    <label className="x-admin-dashboard-label-68">Challenge</label>
                    <textarea
                      rows={2}
                      value={editingProject.challenge || ''}
                      onChange={(e) => setEditingProject({ ...editingProject, challenge: e.target.value })}
                      className="x-admin-dashboard-input-69"
                    />
                  </div>

                  <div>
                    <MarkdownEditor
                      value={editingProject.solution || ''}
                      onChange={(val) => setEditingProject({ ...editingProject, solution: val })}
                      label="Project Case Study Solution (Markdown Supported with Live Preview)"
                      placeholder="Detail the technical architecture, design system, and solution built..."
                      minHeight="x-admin-editor-tall"
                    />
                  </div>

                  <div>
                    <label className="x-admin-dashboard-label-68">Tech Stack (comma separated)</label>
                    <input
                      type="text"
                      value={Array.isArray(editingProject.techStack) ? editingProject.techStack.join(', ') : ''}
                      onChange={(e) =>
                        setEditingProject({
                          ...editingProject,
                          techStack: e.target.value.split(',').map((s) => s.trim()),
                        })
                      }
                      className="x-admin-dashboard-input-69"
                      placeholder="Next.js, TypeScript, Tailwind CSS"
                    />
                  </div>

                  <CloudinaryUploader
                    value={editingProject.image || ''}
                    onChange={(val) => setEditingProject({ ...editingProject, image: val })}
                    label="Project Cover Image (Cloudinary CldImage)"
                    folder="qubtic_projects"
                  />

                  <div className="x-admin-dashboard-div-78">
                    <button type="button" onClick={() => setEditingProject(null)} className="x-admin-dashboard-button-79">
                      Cancel
                    </button>
                    <button type="submit" className="x-admin-dashboard-button-80">
                      <Save className="x-admin-dashboard-check-5" />
                      <span>Save Project</span>
                    </button>
                  </div>
                </form>
              )}

              {/* Projects Grid */}
              <div className="x-admin-dashboard-div-81">
                {projects.map((proj) => (
                  <div
                    key={proj.slug}
                    className="group x-admin-dashboard-div-82"
                  >
                    <div>
                      {/* Top Header with Badges & Distinct Action Buttons */}
                      <div className="x-admin-dashboard-div-83">
                        <div className="x-admin-dashboard-div-84">
                          <span className="x-admin-dashboard-span-85">
                            {proj.category}
                          </span>
                          <span className="x-admin-dashboard-span-86">
                            {proj.year}
                          </span>
                        </div>

                        {/* Distinct High-Contrast Action Buttons */}
                        <div className="x-admin-dashboard-div-87">
                          <button
                            onClick={() => {
                              const isCustom =
                                proj.category &&
                                !PROJECT_CATEGORY_OPTIONS.some((opt) => opt.value === proj.category);
                              setIsCustomCategoryInput(!!isCustom);
                              setEditingProject(proj);
                            }}
                            className="x-admin-dashboard-button-88"
                            title="Edit Project"
                          >
                            <Edit className="x-admin-dashboard-zap-56" />
                          </button>
                          <button
                            onClick={() => handleDeleteProject(proj.slug)}
                            className="x-admin-dashboard-button-89"
                            title="Delete Project"
                          >
                            <Trash2 className="x-admin-dashboard-zap-56" />
                          </button>
                        </div>
                      </div>

                      {/* Project Title & Metric */}
                      <div className="x-admin-dashboard-div-90">
                        <h3 className="x-admin-dashboard-h3-91">
                          {proj.title}
                        </h3>
                        {proj.metric && (
                          <span className="x-admin-dashboard-span-92">
                            ★ {proj.metric}
                          </span>
                        )}
                      </div>

                      <p className="x-admin-dashboard-p-93">
                        {proj.shortDescription}
                      </p>
                    </div>

                    {/* Footer Info & Action Links */}
                    <div className="x-admin-dashboard-div-94">
                      <span className="x-admin-dashboard-span-95">
                        Client: <strong className="x-admin-dashboard-strong-96">{proj.client}</strong>
                      </span>

                      <div className="x-admin-dashboard-div-97">
                        {proj.liveUrl && (
                          <a
                            href={proj.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="x-admin-dashboard-a-98"
                            title="Open Live Demo"
                          >
                            <Globe className="x-admin-dashboard-globe-99" />
                            <span>Live</span>
                          </a>
                        )}
                        <a
                          href={`/portfolio/${proj.slug}`}
                          target="_blank"
                          rel="noreferrer"
                          className="x-admin-dashboard-a-100"
                          title="View Case Study"
                        >
                          <span>View</span>
                          <ExternalLink className="x-admin-dashboard-external-link-101" />
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 3. SERVICES MANAGER TAB */}
          {activeTab === 'services' && (
            <div className="x-admin-dashboard-div-8">
              {editingService && (
                <form onSubmit={handleSaveService} className="x-admin-dashboard-form-102">
                  <div className="x-admin-dashboard-div-63">
                    <h3 className="x-admin-dashboard-h3-64">
                      <Layers className="x-admin-dashboard-briefcase-65" />
                      <span>{editingService.slug ? 'Edit Service' : 'Add New Service'}</span>
                    </h3>
                    <button type="button" onClick={() => setEditingService(null)} className="x-admin-dashboard-button-66">
                      <X className="x-admin-dashboard-briefcase-49" />
                    </button>
                  </div>

                  <div className="x-admin-dashboard-div-103">
                    <div>
                      <label className="x-admin-dashboard-label-68">Service Title</label>
                      <input
                        type="text"
                        required
                        value={editingService.title || ''}
                        onChange={(e) => setEditingService({ ...editingService, title: e.target.value })}
                        className="x-admin-dashboard-input-69"
                        placeholder="e.g. Web Development"
                      />
                    </div>
                    <div>
                      <label className="x-admin-dashboard-label-68">Slug</label>
                      <input
                        type="text"
                        required
                        value={editingService.slug || ''}
                        onChange={(e) => setEditingService({ ...editingService, slug: e.target.value })}
                        className="x-admin-dashboard-input-69"
                        placeholder="e.g. web-development"
                      />
                    </div>
                    <div>
                      <label className="x-admin-dashboard-label-68">Icon Name (Lucide)</label>
                      <input
                        type="text"
                        value={editingService.icon || 'Globe'}
                        onChange={(e) => setEditingService({ ...editingService, icon: e.target.value })}
                        className="x-admin-dashboard-input-69"
                        placeholder="Globe, Code, Layers"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="x-admin-dashboard-label-68">Short Description</label>
                    <textarea
                      rows={2}
                      value={editingService.shortDescription || ''}
                      onChange={(e) => setEditingService({ ...editingService, shortDescription: e.target.value })}
                      className="x-admin-dashboard-input-69"
                    />
                  </div>

                  <div>
                    <label className="x-admin-dashboard-label-68">Long Description</label>
                    <textarea
                      rows={3}
                      value={editingService.longDescription || ''}
                      onChange={(e) => setEditingService({ ...editingService, longDescription: e.target.value })}
                      className="x-admin-dashboard-input-69"
                    />
                  </div>

                  <div>
                    <label className="x-admin-dashboard-label-68">Features List (one feature per line)</label>
                    <textarea
                      rows={4}
                      value={Array.isArray(editingService.features) ? editingService.features.join('\n') : ''}
                      onChange={(e) =>
                        setEditingService({
                          ...editingService,
                          features: e.target.value.split('\n').filter(Boolean),
                        })
                      }
                      className="x-admin-dashboard-textarea-104"
                    />
                  </div>

                  <div className="x-admin-dashboard-div-78">
                    <button type="button" onClick={() => setEditingService(null)} className="x-admin-dashboard-button-79">
                      Cancel
                    </button>
                    <button type="submit" className="x-admin-dashboard-button-80">
                      <Save className="x-admin-dashboard-check-5" />
                      <span>Save Service</span>
                    </button>
                  </div>
                </form>
              )}

              <div className="x-admin-dashboard-div-105">
                {services.map((serv) => (
                  <div key={serv.slug} className="x-admin-dashboard-div-106">
                    <div>
                      <div className="x-admin-dashboard-div-107">
                        <span className="x-admin-dashboard-span-108">
                          Icon: {serv.icon}
                        </span>
                        <div className="x-admin-dashboard-div-87">
                          <button onClick={() => setEditingService(serv)} className="x-admin-dashboard-button-109" title="Edit">
                            <Edit className="x-admin-dashboard-shield-alert-6" />
                          </button>
                          <button onClick={() => handleDeleteService(serv.slug)} className="x-admin-dashboard-button-110" title="Delete">
                            <Trash2 className="x-admin-dashboard-shield-alert-6" />
                          </button>
                        </div>
                      </div>
                      <h3 className="x-admin-dashboard-h3-111">{serv.title}</h3>
                      <p className="x-admin-dashboard-p-112">{serv.shortDescription}</p>
                    </div>
                    <div className="x-admin-dashboard-div-113">
                      Capabilities features: <strong className="x-admin-dashboard-strong-114">{serv.features?.length || 0}</strong>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 4. PRICING MANAGER TAB */}
          {activeTab === 'pricing' && (
            <div className="x-admin-dashboard-div-8">
              <div className="x-admin-dashboard-div-115">
                <div className="x-admin-dashboard-div-21">
                  {(['web', 'saas', 'shopify', 'framer'] as const).map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setEditingPricingCategory(cat)}
                      className={`x-admin-dashboard-button-116 ${
                        editingPricingCategory === cat
                          ? 'x-admin-dashboard-button-117'
                          : 'x-admin-dashboard-button-118'
                      }`}
                    >
                      {cat} ({pricing[cat]?.length || 0})
                    </button>
                  ))}
                </div>

                <button
                  onClick={() =>
                    setEditingPricingPlan({
                      plan: {
                        name: 'New Plan',
                        price: { monthly: 1999, annual: 1599 },
                        description: 'Plan description here',
                        features: [{ name: 'Core Feature', included: true }],
                        popular: false,
                        cta: 'Choose Plan',
                      },
                      index: -1,
                    })
                  }
                  className="x-admin-dashboard-button-119"
                >
                  <Plus className="x-admin-dashboard-check-5" />
                  <span>Add Plan</span>
                </button>
              </div>

              {editingPricingPlan && (
                <form onSubmit={handleSavePricingPlan} className="x-admin-dashboard-form-102">
                  <div className="x-admin-dashboard-div-63">
                    <h3 className="x-admin-dashboard-h3-120">
                      Edit Pricing Plan ({editingPricingCategory.toUpperCase()})
                    </h3>
                    <button type="button" onClick={() => setEditingPricingPlan(null)} className="x-admin-dashboard-button-66">
                      <X className="x-admin-dashboard-briefcase-49" />
                    </button>
                  </div>

                  <div className="x-admin-dashboard-div-103">
                    <div>
                      <label className="x-admin-dashboard-label-68">Plan Name</label>
                      <input
                        type="text"
                        required
                        value={editingPricingPlan.plan.name || ''}
                        onChange={(e) =>
                          setEditingPricingPlan({
                            ...editingPricingPlan,
                            plan: { ...editingPricingPlan.plan, name: e.target.value },
                          })
                        }
                        className="x-admin-dashboard-input-69"
                      />
                    </div>
                    <div>
                      <label className="x-admin-dashboard-label-68">Monthly Price ($)</label>
                      <input
                        type="number"
                        required
                        value={editingPricingPlan.plan.price?.monthly || 0}
                        onChange={(e) =>
                          setEditingPricingPlan({
                            ...editingPricingPlan,
                            plan: {
                              ...editingPricingPlan.plan,
                              price: {
                                monthly: Number(e.target.value),
                                annual: editingPricingPlan.plan.price?.annual || 0,
                              },
                            },
                          })
                        }
                        className="x-admin-dashboard-input-69"
                      />
                    </div>
                    <div>
                      <label className="x-admin-dashboard-label-68">Annual Price ($/mo)</label>
                      <input
                        type="number"
                        required
                        value={editingPricingPlan.plan.price?.annual || 0}
                        onChange={(e) =>
                          setEditingPricingPlan({
                            ...editingPricingPlan,
                            plan: {
                              ...editingPricingPlan.plan,
                              price: {
                                monthly: editingPricingPlan.plan.price?.monthly || 0,
                                annual: Number(e.target.value),
                              },
                            },
                          })
                        }
                        className="x-admin-dashboard-input-69"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="x-admin-dashboard-label-68">Description</label>
                    <textarea
                      rows={2}
                      value={editingPricingPlan.plan.description || ''}
                      onChange={(e) =>
                        setEditingPricingPlan({
                          ...editingPricingPlan,
                          plan: { ...editingPricingPlan.plan, description: e.target.value },
                        })
                      }
                      className="x-admin-dashboard-input-69"
                    />
                  </div>

                  <div className="x-admin-dashboard-div-121">
                    <label className="x-admin-dashboard-label-122">
                      <input
                        type="checkbox"
                        checked={editingPricingPlan.plan.popular || false}
                        onChange={(e) =>
                          setEditingPricingPlan({
                            ...editingPricingPlan,
                            plan: { ...editingPricingPlan.plan, popular: e.target.checked },
                          })
                        }
                        className="x-admin-dashboard-input-123"
                      />
                      <span>Highlight as &quot;Most Popular&quot;</span>
                    </label>
                  </div>

                  <div className="x-admin-dashboard-div-78">
                    <button type="button" onClick={() => setEditingPricingPlan(null)} className="x-admin-dashboard-button-79">
                      Cancel
                    </button>
                    <button type="submit" className="x-admin-dashboard-button-80">
                      <Save className="x-admin-dashboard-check-5" />
                      <span>Save Plan</span>
                    </button>
                  </div>
                </form>
              )}

              <div className="x-admin-dashboard-div-124">
                {(pricing[editingPricingCategory] || []).map((plan, idx) => (
                  <div
                    key={idx}
                    className={`x-admin-dashboard-div-125 ${
                      plan.popular ? 'x-admin-dashboard-div-126' : 'x-admin-dashboard-div-127'
                    }`}
                  >
                    {plan.popular && (
                      <span className="x-admin-dashboard-span-128">
                        Popular
                      </span>
                    )}
                    <div>
                      <h3 className="x-admin-dashboard-h3-129">{plan.name}</h3>
                      <div className="x-admin-dashboard-div-130">
                        ${plan.price.monthly} <span className="x-admin-dashboard-span-131">/mo</span>
                      </div>
                      <p className="x-admin-dashboard-p-132">{plan.description}</p>
                    </div>

                    <div className="x-admin-dashboard-div-133">
                      <button
                        onClick={() => setEditingPricingPlan({ plan, index: idx })}
                        className="x-admin-dashboard-button-134"
                      >
                        Edit Plan
                      </button>
                      <button
                        onClick={() => handleDeletePricingPlan(editingPricingCategory, idx)}
                        className="x-admin-dashboard-button-110"
                        title="Delete"
                      >
                        <Trash2 className="x-admin-dashboard-shield-alert-6" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 5. BLOG MANAGER TAB */}
          {activeTab === 'blog' && (
            <div className="x-admin-dashboard-div-8">
              {editingBlogPost && (
                <form onSubmit={handleSaveBlogPost} className="x-admin-dashboard-form-62">
                  <div className="x-admin-dashboard-div-63">
                    <h3 className="x-admin-dashboard-h3-64">
                      <FileText className="x-admin-dashboard-briefcase-65" />
                      <span>{savedBlogSlug ? 'Edit Article' : 'Create New Article'}</span>
                    </h3>
                    <button type="button" onClick={() => setEditingBlogPost(null)} className="x-admin-dashboard-button-66">
                      <X className="x-admin-dashboard-briefcase-49" />
                    </button>
                  </div>

                  <div className="x-admin-dashboard-div-135">
                    <div>
                      <label className="x-admin-dashboard-label-68">Article Title</label>
                      <input
                        type="text"
                        required
                        value={editingBlogPost.title || ''}
                        onChange={(e) => setEditingBlogPost({ ...editingBlogPost, title: e.target.value })}
                        className="x-admin-dashboard-input-69"
                        placeholder="e.g. Building Modern Web Apps"
                      />
                    </div>
                    <div>
                      <label className="x-admin-dashboard-label-68">Slug</label>
                      <input
                        type="text"
                        required
                        value={editingBlogPost.slug || ''}
                        readOnly={savedBlogSlug !== null}
                        onChange={(e) => setEditingBlogPost({ ...editingBlogPost, slug: e.target.value })}
                        className="x-admin-dashboard-input-69"
                        placeholder="e.g. building-modern-web-apps"
                      />
                    </div>
                    <div>
                      <label className="x-admin-dashboard-label-68">Category</label>
                      <input
                        type="text"
                        value={editingBlogPost.category || 'Engineering'}
                        onChange={(e) => setEditingBlogPost({ ...editingBlogPost, category: e.target.value })}
                        className="x-admin-dashboard-input-69"
                      />
                    </div>
                    <div>
                      <label className="x-admin-dashboard-label-68">Reading Time</label>
                      <input
                        type="text"
                        value={editingBlogPost.readingTime || '5 min read'}
                        onChange={(e) => setEditingBlogPost({ ...editingBlogPost, readingTime: e.target.value })}
                        className="x-admin-dashboard-input-69"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="x-admin-dashboard-label-68">Excerpt / Brief Summary</label>
                    <textarea
                      rows={2}
                      value={editingBlogPost.excerpt || ''}
                      onChange={(e) => setEditingBlogPost({ ...editingBlogPost, excerpt: e.target.value })}
                      className="x-admin-dashboard-input-69"
                    />
                  </div>

                  <div>
                    <MarkdownEditor
                      value={editingBlogPost.content || ''}
                      onChange={(val) => setEditingBlogPost({ ...editingBlogPost, content: val })}
                      label="Full Article Content (Markdown Supported with Live Preview & .md Import)"
                      placeholder="Write your article in Markdown. Supports # headers, **bold**, lists, code blocks, and Cloudinary images..."
                      minHeight="x-admin-editor-taller"
                    />
                  </div>

                  <CloudinaryUploader
                    value={editingBlogPost.image || ''}
                    onChange={(val) => setEditingBlogPost({ ...editingBlogPost, image: val })}
                    label="Blog Header / Cover Image (Cloudinary CldImage)"
                    folder="qubtic_blog"
                  />

                  <div className="x-admin-dashboard-div-78">
                    <button type="button" onClick={() => setEditingBlogPost(null)} className="x-admin-dashboard-button-79">
                      Cancel
                    </button>
                    <button type="submit" className="x-admin-dashboard-button-80">
                      <Save className="x-admin-dashboard-check-5" />
                      <span>Publish Article</span>
                    </button>
                  </div>
                </form>
              )}

              <div className="x-admin-dashboard-div-136">
                <table className="x-admin-dashboard-table-137">
                  <thead className="x-admin-dashboard-thead-138">
                    <tr>
                      <th className="x-admin-dashboard-th-139">Title / Category</th>
                      <th className="x-admin-dashboard-th-139">Reading Time</th>
                      <th className="x-admin-dashboard-th-139">Date</th>
                      <th className="x-admin-dashboard-th-140">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="x-admin-dashboard-tbody-141">
                    {blogPosts.map((post) => (
                      <tr key={post.slug} className="x-admin-dashboard-tr-142">
                        <td className="x-admin-dashboard-th-139">
                          <div className="x-admin-dashboard-div-143">{post.title}</div>
                          <div className="x-admin-dashboard-div-144">{post.category}</div>
                        </td>
                        <td className="x-admin-dashboard-td-145">{post.readingTime}</td>
                        <td className="x-admin-dashboard-td-146">{post.date}</td>
                        <td className="x-admin-dashboard-td-147">
                          <button onClick={() => { setSavedBlogSlug(post.slug); setEditingBlogPost(post); }} className="x-admin-dashboard-button-148" title="Edit">
                            <Edit className="x-admin-dashboard-shield-alert-6" />
                          </button>
                          <button onClick={() => handleDeleteBlogPost(post.slug)} className="x-admin-dashboard-button-149" title="Delete">
                            <Trash2 className="x-admin-dashboard-shield-alert-6" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 6. CLIENT INQUIRIES & LEADS TAB */}
          {activeTab === 'inquiries' && (
            <div className="x-admin-dashboard-div-8">
              <div className="x-admin-dashboard-div-150">
                <div>
                  <h3 className="x-admin-dashboard-h3-151">
                    Client Leads &amp; Inquiries ({inquiries.length})
                  </h3>
                  <p className="x-admin-dashboard-p-152">
                    Direct contact submissions stored securely in the Supabase database.
                  </p>
                </div>
              </div>

              {inquiries.length === 0 ? (
                <div className="x-admin-dashboard-div-153">
                  <Inbox className="x-admin-dashboard-inbox-154" />
                  <h4 className="x-admin-dashboard-h4-155">No Inquiries Yet</h4>
                  <p className="x-admin-dashboard-p-156">
                    When clients submit the contact or project inquiry form on the website, their submissions will appear here in real-time.
                  </p>
                </div>
              ) : (
                <div className="x-admin-dashboard-div-136">
                  <table className="x-admin-dashboard-table-137">
                    <thead className="x-admin-dashboard-thead-138">
                      <tr>
                        <th className="x-admin-dashboard-th-139">Client / Company</th>
                        <th className="x-admin-dashboard-th-139">Service &amp; Budget</th>
                        <th className="x-admin-dashboard-th-139">Message Preview</th>
                        <th className="x-admin-dashboard-th-139">Date</th>
                        <th className="x-admin-dashboard-th-140">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="x-admin-dashboard-tbody-141">
                      {inquiries.map((inq) => (
                        <tr key={inq.id} className="x-admin-dashboard-tr-142">
                          <td className="x-admin-dashboard-th-139">
                            <div className="x-admin-dashboard-div-143">{inq.name}</div>
                            <a href={`mailto:${inq.email}`} className="x-admin-dashboard-a-157">
                              {inq.email}
                            </a>
                            {inq.company && (
                              <span className="x-admin-dashboard-span-158">Org: {inq.company}</span>
                            )}
                          </td>
                          <td className="x-admin-dashboard-th-139">
                            <span className="x-admin-dashboard-span-159">
                              {inq.service}
                            </span>
                            <div className="x-admin-dashboard-div-160">{inq.budget}</div>
                          </td>
                          <td className="x-admin-dashboard-td-161">
                            <p className="x-admin-dashboard-p-162">
                              {inq.message}
                            </p>
                          </td>
                          <td className="x-admin-dashboard-td-163">
                            {new Date(inq.createdAt).toLocaleDateString('en-US', {
                              month: 'short',
                              day: 'numeric',
                              year: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit',
                            })}
                          </td>
                          <td className="x-admin-dashboard-td-164">
                            <a
                              href={`mailto:${inq.email}?subject=Re: Inquiry from ${encodeURIComponent(inq.name)} - Qubtic Studio`}
                              className="x-admin-dashboard-a-165"
                              title="Send Email"
                            >
                              <Mail className="x-admin-dashboard-shield-alert-6" />
                            </a>
                            <button
                              onClick={() => handleDeleteInquiry(inq.id)}
                              className="x-admin-dashboard-button-149"
                              title="Delete Inquiry"
                            >
                              <Trash2 className="x-admin-dashboard-shield-alert-6" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* 7. MEDIA MANAGER TAB */}
          {activeTab === 'media' && (
            <div className="x-admin-dashboard-div-166">
              <MediaLibraryModal
                isOpen={true}
                onClose={() => setActiveTab('overview')}
              />
            </div>
          )}

          {/* 8. FULL SITE CUSTOMIZER TAB */}
          {activeTab === 'settings' && settings && (
            <div className="x-admin-dashboard-div-43">
              {/* Authorized Admin Users Table */}
              <div className="x-admin-dashboard-div-167">
                <div className="x-admin-dashboard-div-168">
                  <div>
                    <h3 className="x-admin-dashboard-h3-169">
                      <Users className="x-admin-dashboard-briefcase-65" />
                      <span>Authorized Database Admins ({adminUsers.length})</span>
                    </h3>
                    <p className="x-admin-dashboard-p-152">
                      Accounts configured in Supabase PostgreSQL database (`admin_users` table).
                    </p>
                  </div>
                  <span className="x-admin-dashboard-span-170">
                    Supabase Synced
                  </span>
                </div>

                <div className="x-admin-dashboard-div-171">
                  <table className="x-admin-dashboard-table-137">
                    <thead className="x-admin-dashboard-thead-138">
                      <tr>
                        <th className="x-admin-dashboard-th-172">Admin Name</th>
                        <th className="x-admin-dashboard-th-172">Email Address</th>
                        <th className="x-admin-dashboard-th-172">Role</th>
                        <th className="x-admin-dashboard-th-172">Status</th>
                      </tr>
                    </thead>
                    <tbody className="x-admin-dashboard-tbody-141">
                      {adminUsers.map((u) => (
                        <tr key={u.id || u.email} className="x-admin-dashboard-tr-173">
                          <td className="x-admin-dashboard-td-174">{u.name}</td>
                          <td className="x-admin-dashboard-td-175">{u.email}</td>
                          <td className="x-admin-dashboard-td-176">
                            <span className="x-admin-dashboard-span-177">
                              {u.role || 'Admin'}
                            </span>
                          </td>
                          <td className="x-admin-dashboard-td-178">
                            <span className="x-admin-dashboard-span-179">
                              <span className="x-admin-dashboard-span-180" />
                              Active in DB
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Site Settings Form */}
              <form onSubmit={handleSaveSettings} className="x-admin-dashboard-div-8">
                <div className="x-admin-dashboard-div-167">
                  <div className="x-admin-dashboard-div-181">
                    <h3 className="x-admin-dashboard-h4-155">
                      Global Site Hero &amp; Brand Settings
                    </h3>
                    <p className="x-admin-dashboard-p-152">Update hero headline, subtitle badge, and contact emails</p>
                  </div>

                  <div className="x-admin-dashboard-div-182">
                    <div>
                      <label className="x-admin-dashboard-label-68">Hero Badge Text</label>
                      <input
                        type="text"
                        value={settings.heroBadge || ''}
                        onChange={(e) => setSettings({ ...settings, heroBadge: e.target.value })}
                        className="x-admin-dashboard-input-69"
                      />
                    </div>
                    <div>
                      <label className="x-admin-dashboard-label-68">Contact Receiver Email</label>
                      <input
                        type="email"
                        value={settings.contactEmail || ''}
                        onChange={(e) => setSettings({ ...settings, contactEmail: e.target.value })}
                        className="x-admin-dashboard-input-69"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="x-admin-dashboard-label-68">Hero Main Title</label>
                    <input
                      type="text"
                      value={settings.heroTitle || ''}
                      onChange={(e) => setSettings({ ...settings, heroTitle: e.target.value })}
                      className="x-admin-dashboard-input-69"
                    />
                  </div>

                  <div>
                    <label className="x-admin-dashboard-label-68">Hero Subtitle / Description</label>
                    <textarea
                      rows={3}
                      value={settings.heroSubtitle || ''}
                      onChange={(e) => setSettings({ ...settings, heroSubtitle: e.target.value })}
                      className="x-admin-dashboard-input-69"
                    />
                  </div>

                  <div className="x-admin-dashboard-div-183">
                    <button type="submit" className="x-admin-dashboard-button-184">
                      <Save className="x-admin-dashboard-check-5" />
                      <span>Save Site Settings to Supabase</span>
                    </button>
                  </div>
                </div>
              </form>
            </div>
          )}

          {/* 9. FRAMER USERS TAB */}
          {activeTab === 'framer_users' && (
            <div className="x-admin-dashboard-div-8">
              <div className="x-admin-dashboard-div-150">
                <div>
                  <h3 className="x-admin-dashboard-h3-151">
                    Framer Plugin Members ({framerUsers.length})
                  </h3>
                  <p className="x-admin-dashboard-p-152">
                    User accounts authenticated across Qubtic Framer plugins (Telegram Commerce, Email Commerce, Frame Drop, Qube Auth, and future extensions) stored in Supabase.
                  </p>
                </div>
                <div className="x-admin-dashboard-div-185">
                  <a
                    href="/framer/auth-bridge"
                    target="_blank"
                    rel="noreferrer"
                    className="x-admin-dashboard-a-186"
                  >
                    <ExternalLink className="x-admin-dashboard-refresh-cw-41" />
                    <span>Test Auth Bridge</span>
                  </a>
                  <button
                    onClick={fetchAllData}
                    className="x-admin-dashboard-button-42"
                  >
                    <RefreshCw className="x-admin-dashboard-refresh-cw-187" />
                    <span>Refresh</span>
                  </button>
                </div>
              </div>

              {/* Dynamic Metric Cards */}
              <div className="x-admin-dashboard-div-188">
                <div className="x-admin-dashboard-div-189">
                  <div className="x-admin-dashboard-div-190">
                    <span>Total Members</span>
                    <Users className="x-admin-dashboard-refresh-cw-41" />
                  </div>
                  <div className="x-admin-dashboard-div-191">{framerUsers.length}</div>
                  <div className="x-admin-dashboard-div-192">Across all plugins</div>
                </div>

                <div className="x-admin-dashboard-div-189">
                  <div className="x-admin-dashboard-div-190">
                    <span>Pro Licenses</span>
                    <Sparkles className="x-admin-dashboard-refresh-cw-41" />
                  </div>
                  <div className="x-admin-dashboard-div-191">
                    {framerUsers.filter((u) => u.plan === 'pro').length}
                  </div>
                  <div className="x-admin-dashboard-div-192">Paid subscriptions</div>
                </div>

                {dynamicPluginFilters.slice(0, 3).map((p) => {
                  const isSelected = framerPluginFilter === p.slug;
                  return (
                    <button
                      key={p.slug}
                      type="button"
                      onClick={() => setFramerPluginFilter(isSelected ? 'all' : p.slug)}
                      className={`x-admin-dashboard-button-193 ${
                        isSelected ? 'x-admin-dashboard-button-194' : 'x-admin-dashboard-div-127'
                      }`}
                    >
                      <div className="x-admin-dashboard-div-190">
                        <span className="x-admin-dashboard-span-195">{p.name}</span>
                        {p.slug === 'telegram-commerce' ? (
                          <Send className="x-admin-dashboard-send-196" />
                        ) : p.slug === 'whatsapp-commerce' ? (
                          <Mail className="x-admin-dashboard-mail-197" />
                        ) : (
                          <Package className="x-admin-dashboard-package-198" />
                        )}
                      </div>
                      <div className="x-admin-dashboard-div-191">{p.count}</div>
                      <div className="x-admin-dashboard-div-199">
                        <span>{p.count === 1 ? '1 member' : `${p.count} members`}</span>
                        {isSelected && <span className="x-admin-dashboard-span-200">Active</span>}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Dynamic Filters & Search Bar */}
              <div className="x-admin-dashboard-div-201">
                {/* Dynamic Filter Pills */}
                <div className="x-admin-dashboard-div-84">
                  <button
                    type="button"
                    onClick={() => setFramerPluginFilter('all')}
                    className={`x-admin-dashboard-button-202 ${
                      framerPluginFilter === 'all'
                        ? 'x-admin-dashboard-button-117'
                        : 'x-admin-dashboard-button-203'
                    }`}
                  >
                    <span>All Plugins</span>
                    <span
                      className={`x-admin-dashboard-span-204 ${
                        framerPluginFilter === 'all' ? 'x-admin-dashboard-span-205' : 'x-admin-dashboard-span-206'
                      }`}
                    >
                      {framerUsers.length}
                    </span>
                  </button>

                  {dynamicPluginFilters.map((p) => {
                    const isSelected = framerPluginFilter === p.slug;
                    return (
                      <button
                        key={p.slug}
                        type="button"
                        onClick={() => setFramerPluginFilter(p.slug)}
                        className={`x-admin-dashboard-button-202 ${
                          isSelected
                            ? 'x-admin-dashboard-button-117'
                            : 'x-admin-dashboard-button-203'
                        }`}
                      >
                        {p.slug === 'telegram-commerce' && <Send className="x-admin-dashboard-send-207" />}
                        {p.slug === 'whatsapp-commerce' && <Mail className="x-admin-dashboard-mail-208" />}
                        {p.slug === 'frame-drop' && <Package className="x-admin-dashboard-package-209" />}
                        {p.slug === 'qube-auth' && <ShieldAlert className="x-admin-dashboard-external-link-34" />}
                        <span>{p.name}</span>
                        <span
                          className={`x-admin-dashboard-span-204 ${
                            isSelected ? 'x-admin-dashboard-span-205' : 'x-admin-dashboard-span-206'
                          }`}
                        >
                          {p.count}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Search Box */}
                <div className="x-admin-dashboard-div-210">
                  <Search className="x-admin-dashboard-search-211" />
                  <input
                    type="text"
                    value={framerSearchQuery}
                    onChange={(e) => setFramerSearchQuery(e.target.value)}
                    placeholder="Search email, name, or plugin..."
                    className="x-admin-dashboard-input-212"
                  />
                  {framerSearchQuery && (
                    <button
                      type="button"
                      onClick={() => setFramerSearchQuery('')}
                      className="x-admin-dashboard-button-213"
                      aria-label="Clear search"
                    >
                      <X className="x-admin-dashboard-zap-56" />
                    </button>
                  )}
                </div>
              </div>

              {/* Status bar & Reset */}
              <div className="x-admin-dashboard-div-214">
                <span>
                  Showing <strong className="x-admin-dashboard-strong-96">{filteredFramerUsers.length}</strong> of{' '}
                  <strong className="x-admin-dashboard-strong-96">{framerUsers.length}</strong> members
                  {framerPluginFilter !== 'all' && (
                    <>
                      {' '}for <span className="x-admin-dashboard-strong-114">{dynamicPluginFilters.find((p) => p.slug === framerPluginFilter)?.name || framerPluginFilter}</span>
                    </>
                  )}
                </span>
                {(framerPluginFilter !== 'all' || framerSearchQuery) && (
                  <button
                    type="button"
                    onClick={() => {
                      setFramerPluginFilter('all');
                      setFramerSearchQuery('');
                    }}
                    className="x-admin-dashboard-button-215"
                  >
                    <X className="x-admin-dashboard-external-link-101" />
                    <span>Reset filter & search</span>
                  </button>
                )}
              </div>

              {/* Users Table */}
              <div className="x-admin-dashboard-div-136">
                <table className="x-admin-dashboard-table-137">
                  <thead className="x-admin-dashboard-thead-216">
                    <tr>
                      <th className="x-admin-dashboard-th-139">User Details</th>
                      <th className="x-admin-dashboard-th-139">Plugin</th>
                      <th className="x-admin-dashboard-th-139">Tier / Plan</th>
                      <th className="x-admin-dashboard-th-139">Auth Token</th>
                      <th className="x-admin-dashboard-th-139">Last Active</th>
                      <th className="x-admin-dashboard-th-140">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="x-admin-dashboard-tbody-141">
                    {filteredFramerUsers.map((u) => (
                      <tr key={u.id} className="x-admin-dashboard-tr-217">
                        <td className="x-admin-dashboard-th-139">
                          <div className="x-admin-dashboard-div-21">
                            <div className="x-admin-dashboard-div-218">
                              {(u.name || u.email || '?').charAt(0)}
                            </div>
                            <div>
                              <div className="x-admin-dashboard-div-219">{u.name || 'Anonymous User'}</div>
                              <div className="x-admin-dashboard-div-220">{u.email}</div>
                            </div>
                          </div>
                        </td>
                        <td className="x-admin-dashboard-th-139">
                          {u.plugin_slug === 'telegram-commerce' ? (
                            <span className="x-admin-dashboard-span-221">
                              <Send className="x-admin-dashboard-send-207" />
                              <span>Telegram Commerce</span>
                            </span>
                          ) : u.plugin_slug === 'whatsapp-commerce' ? (
                            <span className="x-admin-dashboard-span-222">
                              <Mail className="x-admin-dashboard-mail-208" />
                              <span>Email Commerce</span>
                            </span>
                          ) : u.plugin_slug === 'frame-drop' ? (
                            <span className="x-admin-dashboard-span-223">
                              <Package className="x-admin-dashboard-package-209" />
                              <span>Frame Drop</span>
                            </span>
                          ) : u.plugin_slug === 'qube-auth' ? (
                            <span className="x-admin-dashboard-span-224">
                              <ShieldAlert className="x-admin-dashboard-external-link-34" />
                              <span>Qube Auth</span>
                            </span>
                          ) : (
                            <span className="x-admin-dashboard-span-225">
                              <Package className="x-admin-dashboard-package-226" />
                              <span>{u.plugin_name || u.plugin_slug}</span>
                            </span>
                          )}
                        </td>
                        <td className="x-admin-dashboard-th-139">
                          <span
                            className={`x-admin-dashboard-span-227 ${
                              u.plan === 'pro'
                                ? 'x-admin-dashboard-span-228'
                                : 'x-admin-dashboard-span-229'
                            }`}
                          >
                            {u.plan === 'pro' && <Sparkles className="x-admin-dashboard-sparkles-230" />}
                            <span>{u.plan || 'Free'}</span>
                          </span>
                        </td>
                        <td className="x-admin-dashboard-th-139">
                          <div
                            className="x-admin-dashboard-div-231"
                            title="RFC 8628 Token-Based Auth — session credentials stay securely on the server"
                          >
                            <LockKeyhole className="x-admin-dashboard-lock-keyhole-232" />
                            <span>Server managed</span>
                          </div>
                        </td>
                        <td className="x-admin-dashboard-td-233">
                          {new Date(u.last_login_at).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric',
                          })}
                        </td>
                        <td className="x-admin-dashboard-th-140">
                          <button
                            onClick={() => handleDeleteFramerUser(u.id)}
                            className="x-admin-dashboard-button-234"
                            title="Delete Session"
                          >
                            <Trash2 className="x-admin-dashboard-shield-alert-6" />
                          </button>
                        </td>
                      </tr>
                    ))}
                    {filteredFramerUsers.length === 0 && (
                      <tr>
                        <td colSpan={6} className="x-admin-dashboard-td-235">
                          <div className="x-admin-dashboard-div-236">
                            <div className="x-admin-dashboard-div-237">
                              <Users className="x-admin-dashboard-briefcase-65" />
                            </div>
                            <p className="x-admin-dashboard-p-238">No members found</p>
                            <p className="x-admin-dashboard-p-239">
                              {framerSearchQuery
                                ? `No members matched "${framerSearchQuery}" in ${framerPluginFilter === 'all' ? 'any plugin' : framerPluginFilter}.`
                                : `No members registered for ${framerPluginFilter} yet.`}
                            </p>
                            {(framerPluginFilter !== 'all' || framerSearchQuery) && (
                              <button
                                type="button"
                                onClick={() => {
                                  setFramerPluginFilter('all');
                                  setFramerSearchQuery('');
                                }}
                                className="x-admin-dashboard-button-240"
                              >
                                Show all members
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
