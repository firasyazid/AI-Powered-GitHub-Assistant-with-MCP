// Add a declaration for the debug property on window
declare global {
  interface Window {
    __lastReviewDebug?: string;
  }
}
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { AlertTriangle, RefreshCw, CheckCircle, Clock, AlertCircle, Code, Search } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { getUserRepos, reviewFile } from '@/services/issues';


interface Repo {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  owner: {
    login: string;
    avatar_url: string;
  };
}


interface ReviewBug {
  id: string;
  description: string;
  suggestion: string;
}

interface ReviewStyle {
  id: string;
  description: string;
  suggestion: string;
}

interface ReviewOptimization {
  id: string;
  description: string;
  suggestion: string;
}

interface ReviewFileAnalysis {
  summary: string;
  potential_bugs: ReviewBug[];
  style_improvements: ReviewStyle[];
  optimization_suggestions: ReviewOptimization[];
}

interface ReviewIssue {
  number: number;
  title: string;
  url: string;
  analysis: string; // JSON string
}

const CodeReview = () => {
  const [repos, setRepos] = useState<Repo[]>([]);
  const [repoSearch, setRepoSearch] = useState('');
  const [selectedRepo, setSelectedRepo] = useState<Repo | null>(null);
  const [filePath, setFilePath] = useState('');
  const [loadingRepos, setLoadingRepos] = useState(false);
  const [loadingReview, setLoadingReview] = useState(false);
  const [reviewedFile, setReviewedFile] = useState<string>('');
  const [reviewAnalysis, setReviewAnalysis] = useState<ReviewFileAnalysis | null>(null);
  const { toast } = useToast();

  // Get token from localStorage
  const token = localStorage.getItem('token') || undefined;

  // Fetch repos on mount
  useEffect(() => {
    if (!token) {
      toast({
        title: 'Token Missing',
        description: 'Please sign in to view repositories.',
        variant: 'destructive',
      });
      return;
    }
    setLoadingRepos(true);
    getUserRepos(token)
      .then(res => {
        setRepos(res.data || []);
      })
      .catch(err => {
        toast({ title: 'Error', description: err.message, variant: 'destructive' });
      })
      .finally(() => setLoadingRepos(false));
  }, [toast, token]);


  // Handle review file
  const handleReview = async () => {
    if (!selectedRepo || !filePath) {
      toast({
        title: "Missing Information",
        description: "Please select a repository and enter a file path.",
        variant: "destructive",
      });
      return;
    }
    setLoadingReview(true);
  setReviewedFile('');
    setReviewAnalysis(null);
    reviewFile({ repo: selectedRepo.name, path: filePath, token })
      .then(res => {
        console.log('Review API response:', res);
        // Store the raw review response for debugging
        window.__lastReviewDebug = JSON.stringify(res, null, 2);
        if (res.data && res.data.review) {
          setReviewedFile(res.data.file);
          try {
            const parsed = JSON.parse(res.data.review);
            if (
              typeof parsed.summary === 'string' &&
              Array.isArray(parsed.potential_bugs) &&
              Array.isArray(parsed.style_improvements) &&
              Array.isArray(parsed.optimization_suggestions)
            ) {
              setReviewAnalysis(parsed);
            } else {
              setReviewAnalysis(null);
              toast({
                title: 'Invalid Review Data',
                description: 'The review response is missing required fields.',
                variant: 'destructive',
              });
            }
          } catch {
            setReviewAnalysis(null);
            toast({
              title: 'Invalid Review JSON',
              description: 'Could not parse the review response.',
              variant: 'destructive',
            });
          }
        } else {
          setReviewAnalysis(null);
          toast({
            title: 'No Review Data',
            description: 'No review was returned for this file.',
            variant: 'destructive',
          });
        }
        toast({
          title: "Code review completed",
          description: `Analysis finished for ${filePath} in ${selectedRepo.name}`,
        });
      })
      .catch(err => {
        toast({ title: 'Error', description: err.message, variant: 'destructive' });
      })
      .finally(() => setLoadingReview(false));
  };


  // Helper for priority color
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'text-red-500';
      case 'medium': return 'text-yellow-500';
      case 'low': return 'text-green-500';
      default: return 'text-muted-foreground';
    }
  };

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'high': return AlertCircle;
      case 'medium': return Clock;
      case 'low': return CheckCircle;
      default: return AlertTriangle;
    }
  };


  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <h1 className="text-4xl font-bold text-foreground mb-2 flex items-center">
            <Code className="h-8 w-8 text-blue-500 mr-3" />
            File Code Review
          </h1>
          <p className="text-xl text-muted-foreground">
            Get comprehensive analysis of your code with AI-powered insights
          </p>
        </div>

        {/* Repo Search & List */}
        <Card className="shadow-elegant border-border/50 mb-8 animate-scale-in">
          <CardHeader>
            <CardTitle className="text-foreground">Repository & File Selection</CardTitle>
            <CardDescription>
              Select a repository and enter the file path you want to review
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col md:flex-row md:items-center md:space-x-4 mb-4">
              <input
                type="text"
                placeholder="Search repositories..."
                value={repoSearch}
                onChange={e => setRepoSearch(e.target.value)}
                className="input input-bordered w-full md:w-1/2 mb-2 md:mb-0"
                style={{ padding: '0.5rem 1rem', borderRadius: 8, border: '1px solid #e5e7eb', color: '#000' }}
              />
              <Button
                onClick={() => {
                  setRepoSearch('');
                  setRepos([]);
                  setSelectedRepo(null);
                  setLoadingRepos(true);
                  getUserRepos(token)
                    .then(res => setRepos(res.data || []))
                    .catch(err => toast({ title: 'Error', description: err.message, variant: 'destructive' }))
                    .finally(() => setLoadingRepos(false));
                }}
                variant="outline"
                className="ml-0 md:ml-2"
                disabled={loadingRepos}
              >
                {loadingRepos ? <RefreshCw className="animate-spin h-4 w-4" /> : 'Refresh'}
              </Button>
            </div>
            <div className="overflow-x-auto mt-2 max-h-56 rounded-lg border border-border/30 bg-background/80 mb-4">
              {loadingRepos ? (
                <div className="flex items-center justify-center py-8 text-muted-foreground">
                  <RefreshCw className="animate-spin h-6 w-6 mr-2" /> Loading repositories...
                </div>
              ) : (
                <ul className="divide-y divide-border/30">
                  {repos
                    .filter(repo => repo.name.toLowerCase().includes(repoSearch.toLowerCase()))
                    .map(repo => (
                      <li
                        key={repo.id}
                        className={`flex items-center px-4 py-3 cursor-pointer hover:bg-accent/30 transition-smooth ${selectedRepo?.id === repo.id ? 'bg-accent/20' : ''}`}
                        onClick={() => setSelectedRepo(repo)}
                      >
                        <img src={repo.owner.avatar_url} alt={repo.owner.login} className="h-8 w-8 rounded-full mr-3 border" />
                        <div className="flex-1">
                          <span className="font-medium text-foreground">{repo.name}</span>
                          <span className="ml-2 text-xs text-muted-foreground">{repo.owner.login}</span>
                          {repo.description && (
                            <div className="text-xs text-muted-foreground mt-1 line-clamp-1">{repo.description}</div>
                          )}
                        </div>
                        {selectedRepo?.id === repo.id && <Badge variant="default" className="ml-2">Selected</Badge>}
                      </li>
                    ))}
                  {repos.length === 0 && (
                    <li className="text-center text-muted-foreground py-8">No repositories found.</li>
                  )}
                </ul>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="file-path">File Path</Label>
              <Input
                id="file-path"
                type="text"
                placeholder="e.g., src/components/auth/login.tsx"
                value={filePath}
                onChange={e => setFilePath(e.target.value)}
                style={{ color: '#fff' }}
              />
            </div>
            <Button
              onClick={handleReview}
              disabled={loadingReview || !selectedRepo || !filePath}
              className="w-full md:w-auto gradient-primary hover-glow transition-smooth mt-4"
            >
              {loadingReview ? (
                <>
                  <Search className="mr-2 h-4 w-4 animate-spin" />
                  Analyzing Code...
                </>
              ) : (
                <>
                  <Search className="mr-2 h-4 w-4" />
                  Review File
                </>
              )}
            </Button>
          </CardContent>
        </Card>


        {/* Review Results for new API format */}
        {reviewAnalysis && (
          <Card className="shadow-elegant border-border/50 animate-scale-in">
            <CardHeader>
              <CardTitle className="text-foreground">Review Results</CardTitle>
              <CardDescription>
                <span className="block">File: <span className="font-mono text-primary">{reviewedFile}</span></span>
                <span className="block mt-2">{reviewAnalysis.summary}</span>
              </CardDescription>
            </CardHeader>
            <CardContent>
              {/* Potential Bugs */}
              <div className="mb-6">
                <h3 className="font-semibold text-lg mb-2 flex items-center"><AlertTriangle className="h-5 w-5 text-red-500 mr-2" />Potential Bugs</h3>
                {reviewAnalysis.potential_bugs.length > 0 ? (
                  <ul className="space-y-3">
                    {reviewAnalysis.potential_bugs.map((bug, idx) => (
                      <li key={bug.id + '-' + idx} className="p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                        <div className="font-medium text-foreground mb-1">{bug.id}</div>
                        <div className="text-sm text-muted-foreground mb-1">{bug.description}</div>
                        <div className="text-xs text-primary font-semibold">Suggestion: {bug.suggestion}</div>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="text-muted-foreground">No potential bugs found.</div>
                )}
              </div>
              {/* Style Improvements */}
              <div className="mb-6">
                <h3 className="font-semibold text-lg mb-2 flex items-center"><Code className="h-5 w-5 text-yellow-500 mr-2" />Style Improvements</h3>
                {reviewAnalysis.style_improvements.length > 0 ? (
                  <ul className="space-y-3">
                    {reviewAnalysis.style_improvements.map((style, idx) => (
                      <li key={style.id + '-' + idx} className="p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                        <div className="font-medium text-foreground mb-1">{style.id}</div>
                        <div className="text-sm text-muted-foreground mb-1">{style.description}</div>
                        <div className="text-xs text-primary font-semibold">Suggestion: {style.suggestion}</div>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="text-muted-foreground">No style improvements found.</div>
                )}
              </div>
              {/* Optimization Suggestions */}
              <div className="mb-6">
                <h3 className="font-semibold text-lg mb-2 flex items-center"><Clock className="h-5 w-5 text-blue-500 mr-2" />Optimization Suggestions</h3>
                {reviewAnalysis.optimization_suggestions.length > 0 ? (
                  <ul className="space-y-3">
                    {reviewAnalysis.optimization_suggestions.map((opt, idx) => (
                      <li key={opt.id + '-' + idx} className="p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                        <div className="font-medium text-foreground mb-1">{opt.id}</div>
                        <div className="text-sm text-muted-foreground mb-1">{opt.description}</div>
                        <div className="text-xs text-primary font-semibold">Suggestion: {opt.suggestion}</div>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="text-muted-foreground">No optimization suggestions found.</div>
                )}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Empty State */}
        {!loadingReview && !reviewAnalysis && window.__lastReviewDebug && (() => {
          let parsed = null;
          let file = '';
          try {
            const raw = JSON.parse(window.__lastReviewDebug);
            if (raw.data && raw.data.review) {
              file = raw.data.file || '';
              parsed = typeof raw.data.review === 'string' ? JSON.parse(raw.data.review) : raw.data.review;
            }
          } catch { /* empty */ }
          if (!parsed) {
            return (
              <Card className="shadow-card border-border/50 animate-fade-in">
                <CardContent className="p-12 text-center">
                  <Code className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-foreground mb-2">No review results to display</h3>
                  <p className="text-muted-foreground mb-6">The review response could not be parsed.</p>
                </CardContent>
              </Card>
            );
          }
          return (
            <Card className="shadow-card border-border/50 animate-fade-in">
              <CardHeader>
                <CardTitle className="text-foreground">Review Results (Fallback)</CardTitle>
                <CardDescription>
                  {file && <span className="block">File: <span className="font-mono text-primary">{file}</span></span>}
                  {parsed.summary && <span className="block mt-2">{parsed.summary}</span>}
                </CardDescription>
              </CardHeader>
              <CardContent>
                {/* Potential Bugs */}
                {Array.isArray(parsed.potential_bugs) && parsed.potential_bugs.length > 0 && (
                  <div className="mb-8">
                    <h3 className="font-bold text-lg mb-4 flex items-center text-red-400"><AlertTriangle className="h-5 w-5 mr-2" />Potential Bugs</h3>
                    <ul className="space-y-4">
                      {parsed.potential_bugs.map((bug, idx) => (
                        <li key={bug.id || bug.description || idx} className="p-4 rounded-xl bg-red-950/40 border border-red-900/30">
                          {bug.id && <div className="font-semibold text-red-300 mb-1">{bug.id}</div>}
                          <div className="text-base text-foreground mb-2">{bug.description}</div>
                          <div className="text-sm text-yellow-300 font-medium">{bug.suggestion || bug.fix}</div>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {/* Style Improvements */}
                {Array.isArray(parsed.style_improvements) && parsed.style_improvements.length > 0 && (
                  <div className="mb-8">
                    <h3 className="font-bold text-lg mb-4 flex items-center text-yellow-400"><Code className="h-5 w-5 mr-2" />Style Improvements</h3>
                    <ul className="space-y-4">
                      {parsed.style_improvements.map((style, idx) => (
                        <li key={style.id || style.description || idx} className="p-4 rounded-xl bg-yellow-950/40 border border-yellow-900/30">
                          {style.id && <div className="font-semibold text-yellow-300 mb-1">{style.id}</div>}
                          <div className="text-base text-foreground mb-2">{style.description}</div>
                          <div className="text-sm text-blue-300 font-medium">{style.suggestion || style.fix}</div>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {/* Optimization Suggestions */}
                {Array.isArray(parsed.optimization_suggestions) && parsed.optimization_suggestions.length > 0 && (
                  <div className="mb-8">
                    <h3 className="font-bold text-lg mb-4 flex items-center text-blue-400"><Clock className="h-5 w-5 mr-2" />Optimization Suggestions</h3>
                    <ul className="space-y-4">
                      {parsed.optimization_suggestions.map((opt, idx) => (
                        <li key={opt.id || opt.description || idx} className="p-4 rounded-xl bg-blue-950/40 border border-blue-900/30">
                          {opt.id && <div className="font-semibold text-blue-300 mb-1">{opt.id}</div>}
                          <div className="text-base text-foreground mb-2">{opt.description}</div>
                          <div className="text-sm text-green-300 font-medium">{opt.suggestion || opt.fix}</div>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {/* Missing Documentation or Tests */}
                {Array.isArray(parsed.missing_documentation_or_tests) && parsed.missing_documentation_or_tests.length > 0 && (
                  <div className="mb-8">
                    <h3 className="font-bold text-lg mb-4 flex items-center text-purple-400"><AlertCircle className="h-5 w-5 mr-2" />Missing Documentation or Tests</h3>
                    <ul className="space-y-4">
                      {parsed.missing_documentation_or_tests.map((item, idx) => (
                        <li key={item.id || item.description || idx} className="p-4 rounded-xl bg-purple-950/40 border border-purple-900/30">
                          {item.id && <div className="font-semibold text-purple-300 mb-1">{item.id}</div>}
                          <div className="text-base text-foreground mb-2">{item.description}</div>
                          <div className="text-sm text-pink-300 font-medium">{item.suggestion || item.fix}</div>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {/* If nothing matched, show fallback */}
                {!parsed.summary && !parsed.potential_bugs && !parsed.style_improvements && !parsed.optimization_suggestions && !parsed.missing_documentation_or_tests && (
                  <div className="text-muted-foreground">No review details found in the response.</div>
                )}
              </CardContent>
            </Card>
          );
        })()}
      </div>
    </div>
  );
};

export default CodeReview;