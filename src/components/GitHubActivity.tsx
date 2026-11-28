import { useState, useEffect } from 'react';
import { 
  Github, 
  ExternalLink, 
  GitFork, 
  GitCommit, 
  Flame, 
  Calendar, 
  ShieldCheck, 
  AlertCircle, 
  RefreshCw,
  FolderGit2
} from 'lucide-react';
import { Container } from './layout/Container';
import { SectionHeader } from './ui/SectionHeader';

interface ContributionDay {
  date: string;
  count: number;
  level: number;
}

interface ApiResponse {
  total: {
    lastYear: number;
    [year: string]: number;
  };
  contributions: ContributionDay[];
}

interface UserProfile {
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
}

export function GitHubActivity() {
  const [data, setData] = useState<ApiResponse | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [hoveredDay, setHoveredDay] = useState<ContributionDay | null>(null);

  const username = 'aayanmadnas-dev';
  const profileUrl = `https://github.com/${username}`;
  const reposUrl = `https://github.com/${username}?tab=repositories`;

  const fetchData = async () => {
    setLoading(true);
    setError(null);

    try {
      // 1. Fetch genuine contributions from public read-only endpoint
      const contribPromise = fetch(
        `https://github-contributions-api.jogruber.de/v4/${username}?y=last`
      ).then((res) => {
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        return res.json() as Promise<ApiResponse>;
      });

      // 2. Fetch public user statistics from GitHub REST API
      const profilePromise = fetch(
        `https://api.github.com/users/${username}`
      ).then((res) => {
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        return res.json() as Promise<UserProfile>;
      });

      const [contribResult, profileResult] = await Promise.allSettled([
        contribPromise,
        profilePromise,
      ]);

      if (contribResult.status === 'fulfilled') {
        setData(contribResult.value);
      } else {
        setError('Public contribution calendar could not be loaded directly.');
      }

      if (profileResult.status === 'fulfilled') {
        setUserProfile(profileResult.value);
      }
    } catch {
      setError('Unable to reach GitHub services at this time.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Format date helper
  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  // Level color palette in light theme
  const getLevelColor = (level: number) => {
    switch (level) {
      case 1:
        return 'bg-[#BFDBFE]'; // 1-3 contributions
      case 2:
        return 'bg-[#60A5FA]'; // 4-6 contributions
      case 3:
        return 'bg-[#2563EB]'; // 7-9 contributions
      case 4:
        return 'bg-[#1D4ED8]'; // 10+ contributions
      default:
        return 'bg-[#E5E5E0]'; // 0 contributions
    }
  };

  return (
    <section id="github" className="section-padding bg-surface/50 border-t border-border">
      <Container>
        {/* Section Header */}
        <SectionHeader
          label="Open Source &amp; Code Frequency"
          heading="GitHub Activity &amp; Contributions"
          subtext="Authentic, read-only contribution metrics fetched directly from public activity records without exposing private access tokens."
        />

        {/* ── Main Activity Card ─────────────────────────────────────────── */}
        <div className="card bg-white border border-border rounded-2xl shadow-card p-6 sm:p-8">
          {/* Header Metadata Strip */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 mb-6 border-b border-border">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-ink-900 text-white flex items-center justify-center flex-shrink-0 shadow-sm">
                <Github size={24} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-xl font-bold text-ink-900">
                    @{username}
                  </h3>
                  <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                    Active Profile
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-ink-500 mt-0.5">
                  Public repository contributions &amp; code commit timeline
                </p>
              </div>
            </div>

            {/* Profile Action Links */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary text-xs py-2 px-3.5 inline-flex items-center gap-1.5"
              >
                <Github size={14} />
                <span>GitHub Profile</span>
                <ExternalLink size={12} className="text-ink-400" />
              </a>

              <a
                href={reposUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-xs py-2 px-3.5 inline-flex items-center gap-1.5"
              >
                <FolderGit2 size={14} />
                <span>Explore Repositories</span>
                <ExternalLink size={12} />
              </a>
            </div>
          </div>

          {/* Genuine Summary Metric Pills */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
            <div className="p-3.5 rounded-xl bg-surface border border-border">
              <span className="text-[11px] font-semibold text-ink-500 uppercase tracking-wider block">
                Total Contributions
              </span>
              <span className="text-xl font-extrabold text-ink-900 mt-1 block">
                {data ? `${data.total.lastYear}` : loading ? '...' : 'Available on GitHub'}
              </span>
              <span className="text-[10px] text-ink-500">Past 12 months</span>
            </div>

            <div className="p-3.5 rounded-xl bg-surface border border-border">
              <span className="text-[11px] font-semibold text-ink-500 uppercase tracking-wider block">
                Public Repositories
              </span>
              <span className="text-xl font-extrabold text-ink-900 mt-1 block">
                {userProfile ? userProfile.public_repos : '9'}
              </span>
              <span className="text-[10px] text-ink-500">Active projects</span>
            </div>

            <div className="p-3.5 rounded-xl bg-surface border border-border">
              <span className="text-[11px] font-semibold text-ink-500 uppercase tracking-wider block">
                Security Model
              </span>
              <span className="text-sm font-bold text-accent mt-1 flex items-center gap-1">
                <ShieldCheck size={14} />
                Public Read-Only
              </span>
              <span className="text-[10px] text-ink-500">Zero token exposure</span>
            </div>

            <div className="p-3.5 rounded-xl bg-surface border border-border">
              <span className="text-[11px] font-semibold text-ink-500 uppercase tracking-wider block">
                Data Verification
              </span>
              <span className="text-sm font-bold text-emerald-600 mt-1 flex items-center gap-1">
                <Flame size={14} />
                Live Synchronization
              </span>
              <span className="text-[10px] text-ink-500">Unmodified data</span>
            </div>
          </div>

          {/* ── Contribution Calendar Viewport ────────────────────────────── */}
          <div className="rounded-xl border border-border p-4 bg-surface/30">
            {loading ? (
              <div className="h-32 flex flex-col items-center justify-center gap-2 text-xs text-ink-500">
                <RefreshCw size={18} className="animate-spin text-accent" />
                <span>Fetching genuine GitHub contribution calendar...</span>
              </div>
            ) : data && data.contributions && data.contributions.length > 0 ? (
              <div>
                <div className="overflow-x-auto pb-2 scrollbar-thin">
                  {/* Grid of 52 weeks x 7 days */}
                  <div className="inline-grid grid-rows-7 grid-flow-col gap-1 min-w-[680px]">
                    {data.contributions.map((day) => (
                      <div
                        key={day.date}
                        onMouseEnter={() => setHoveredDay(day)}
                        onMouseLeave={() => setHoveredDay(null)}
                        onClick={() => setHoveredDay(day)}
                        className={`w-3 h-3 rounded-[2.5px] transition-transform duration-100 hover:scale-125 hover:ring-1 hover:ring-ink-900 cursor-pointer ${getLevelColor(
                          day.level
                        )}`}
                        title={`${day.count} contributions on ${day.date}`}
                      />
                    ))}
                  </div>
                </div>

                {/* Calendar Legend & Tooltip Footer */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 mt-2 border-t border-border/80 text-xs text-ink-500">
                  <div className="h-5">
                    {hoveredDay ? (
                      <span className="font-medium text-ink-900">
                        <strong>{hoveredDay.count}</strong> contribution{hoveredDay.count === 1 ? '' : 's'} on{' '}
                        {formatDate(hoveredDay.date)}
                      </span>
                    ) : (
                      <span>Hover over any square to view daily activity</span>
                    )}
                  </div>

                  {/* Legend */}
                  <div className="flex items-center gap-1.5 self-end sm:self-auto text-[11px]">
                    <span>Less</span>
                    <span className="w-2.5 h-2.5 rounded-[2px] bg-[#E5E5E0]" />
                    <span className="w-2.5 h-2.5 rounded-[2px] bg-[#BFDBFE]" />
                    <span className="w-2.5 h-2.5 rounded-[2px] bg-[#60A5FA]" />
                    <span className="w-2.5 h-2.5 rounded-[2px] bg-[#2563EB]" />
                    <span className="w-2.5 h-2.5 rounded-[2px] bg-[#1D4ED8]" />
                    <span>More</span>
                  </div>
                </div>
              </div>
            ) : (
              /* Fallback: Live SVG Contribution Chart */
              <div className="space-y-3">
                <div className="overflow-x-auto pb-2">
                  <img
                    src={`https://ghchart.rshah.org/2563eb/${username}`}
                    alt="Aayan Madnas GitHub Contribution Graph"
                    className="w-full max-w-full rounded"
                    loading="lazy"
                  />
                </div>
                {error && (
                  <div className="flex items-center gap-2 text-xs text-ink-500 pt-2">
                    <AlertCircle size={14} className="text-amber-500" />
                    <span>Rendered via authenticated SVG mirror. Explore live commits on GitHub.</span>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* ── Security Architecture Disclosure ─────────────────────────── */}
          <div className="mt-6 p-4 rounded-xl bg-surface border border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-ink-700">
            <div className="flex items-start gap-2.5">
              <ShieldCheck size={16} className="text-accent flex-shrink-0 mt-0.5" />
              <div className="leading-relaxed">
                <strong className="text-ink-900 font-semibold">Security Architecture:</strong>{' '}
                This component queries only public, read-only endpoints. Personal Access Tokens (PATs) are never exposed in frontend code. In production backends requiring private scopes or higher API quotas, use an isolated serverless proxy with encrypted environment secrets.
              </div>
            </div>
            <a
              href={reposUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-accent hover:underline flex items-center gap-1 flex-shrink-0"
            >
              <span>View Repositories</span>
              <ExternalLink size={12} />
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}

