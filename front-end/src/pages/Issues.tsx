/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState, useEffect } from 'react';
import { getUserRepos, getAnalyzedIssues } from '@/services/issues';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { AlertTriangle, RefreshCw, Tag, CheckCircle, Clock, AlertCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface Issue {
  id: number;
  title: string;
  url: string;
  summary: string;
  suggestedLabels: string[];
  priority: 'low' | 'medium' | 'high';
  status: 'pending' | 'applied';
}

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

const Issues = () => {
  const [repos, setRepos] = useState<Repo[]>([]);
  const [repoSearch, setRepoSearch] = useState('');
  const [selectedRepo, setSelectedRepo] = useState<Repo | null>(null);
  const [issues, setIssues] = useState<Issue[]>([]);
  const [loadingRepos, setLoadingRepos] = useState(false);
  const [loadingIssues, setLoadingIssues] = useState(false);
  const [applyingLabels, setApplyingLabels] = useState<number | null>(null);
  const { toast } = useToast();


  // Get JWT token from localStorage
  const token = localStorage.getItem('token') || undefined;
  console.log('JWT Token used for API:', token);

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



  // Fetch analyzed issues for selected repo
  const fetchIssues = async (repo: Repo) => {
    if (!token) return toast({ title: 'Error', description: 'No token found', variant: 'destructive' });
    setLoadingIssues(true);
    setIssues([]);
    setSelectedRepo(repo);
    getAnalyzedIssues({ repo: repo.name, token })
      .then(res => {
        // Map API response to Issue[]
        const mappedIssues: Issue[] = (res.data || []).map((item: any) => {
          let analysisObj: any = {};
          try {
            analysisObj = JSON.parse(item.analysis);
          } catch {
            analysisObj = {};
          }
          return {
            id: item.number, // Use GitHub issue number as id
            number: item.number,
            title: item.title,
            url: item.url,
            summary: analysisObj.summary || '',
            suggestedLabels: analysisObj.suggested_labels || [],
            priority: (analysisObj.priority as 'low' | 'medium' | 'high') || 'low',
            status: 'pending',
          };
        });
        setIssues(mappedIssues);
        toast({
          title: 'Issues fetched successfully',
          description: `Found ${mappedIssues.length} issues for ${repo.name}.`,
        });
      })
      .catch(err => {
        toast({ title: 'Error', description: err.message, variant: 'destructive' });
      })
      .finally(() => setLoadingIssues(false));
  };

  const applyLabels = async (issueId: number) => {
    setApplyingLabels(issueId);
    
    // Simulate API call
    setTimeout(() => {
      setIssues(issues.map(issue => 
        issue.id === issueId 
          ? { ...issue, status: 'applied' as const }
          : issue
      ));
      setApplyingLabels(null);
      toast({
        title: "Labels applied successfully",
        description: `Issue #${issueId} has been updated with suggested labels.`,
      });
    }, 1000);
  };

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
            <AlertTriangle className="h-8 w-8 text-orange-500 mr-3" />
            Issue Triage & Summarization
          </h1>
          <p className="text-xl text-muted-foreground mb-4">
            Analyze and categorize GitHub issues with AI. Select a repository to begin.
          </p>
          {/* Repo Search & List */}
          <div className="bg-card/60 rounded-lg shadow-card p-4 mb-6">
            <div className="flex flex-col md:flex-row md:items-center md:space-x-4">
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
                  setIssues([]);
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
            <div className="overflow-x-auto mt-4 max-h-56 rounded-lg border border-border/30 bg-background/80">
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
                        onClick={() => fetchIssues(repo)}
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
          </div>
        </div>

        {/* Stats Cards */}
        {issues.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8 animate-fade-in">
            <Card className="shadow-card border-border/50">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Issues</p>
                    <p className="text-2xl font-bold text-foreground">{issues.length}</p>
                  </div>
                  <AlertTriangle className="h-6 w-6 text-orange-500" />
                </div>
              </CardContent>
            </Card>
            <Card className="shadow-card border-border/50">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">High Priority</p>
                    <p className="text-2xl font-bold text-red-500">
                      {issues.filter(i => i.priority === 'high').length}
                    </p>
                  </div>
                  <AlertCircle className="h-6 w-6 text-red-500" />
                </div>
              </CardContent>
            </Card>
            <Card className="shadow-card border-border/50">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Labels Applied</p>
                    <p className="text-2xl font-bold text-accent">
                      {issues.filter(i => i.status === 'applied').length}
                    </p>
                  </div>
                  <Tag className="h-6 w-6 text-accent" />
                </div>
              </CardContent>
            </Card>
            <Card className="shadow-card border-border/50">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Pending</p>
                    <p className="text-2xl font-bold text-yellow-500">
                      {issues.filter(i => i.status === 'pending').length}
                    </p>
                  </div>
                  <Clock className="h-6 w-6 text-yellow-500" />
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Issues Table */}
        {selectedRepo && (
          <div className="mb-8 animate-fade-in">
            <div className="flex items-center mb-2">
              <img src={selectedRepo.owner.avatar_url} alt={selectedRepo.owner.login} className="h-7 w-7 rounded-full mr-2 border" />
              <span className="font-semibold text-lg text-foreground">{selectedRepo.name}</span>
              <a href={selectedRepo.html_url} target="_blank" rel="noopener noreferrer" className="ml-2 text-xs text-primary underline">View on GitHub</a>
            </div>
            <p className="text-muted-foreground text-sm mb-2">{selectedRepo.description}</p>
          </div>
        )}
        {loadingIssues ? (
          <Card className="shadow-card border-border/50 animate-fade-in">
            <CardContent className="p-12 text-center">
              <RefreshCw className="h-16 w-16 text-muted-foreground mx-auto mb-4 animate-spin" />
              <h3 className="text-xl font-semibold text-foreground mb-2">Fetching Issues...</h3>
              <p className="text-muted-foreground mb-6">Analyzing issues for <span className="font-semibold">{selectedRepo?.name}</span></p>
            </CardContent>
          </Card>
        ) : issues.length > 0 ? (
          <Card className="shadow-elegant border-border/50 animate-scale-in">
            <CardHeader>
              <CardTitle className="text-foreground">Issue Analysis Results</CardTitle>
              <CardDescription>
                AI-generated summaries and label suggestions for your GitHub issues
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Issue #</TableHead>
                    <TableHead>Title</TableHead>
                    <TableHead>AI Summary</TableHead>
                    <TableHead>Suggested Labels</TableHead>
                    <TableHead>Priority</TableHead>
                    <TableHead>Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {issues.map((issue) => {
                    const PriorityIcon = getPriorityIcon(issue.priority);
                    return (
                      <TableRow key={issue.id} className="hover:bg-muted/30">
                        <TableCell className="font-mono text-primary">#{issue.id}</TableCell>
                        <TableCell className="max-w-xs">
                          <p className="font-medium text-foreground truncate">{issue.title}</p>
                        </TableCell>
                        <TableCell className="max-w-md">
                          <p className="text-sm text-muted-foreground line-clamp-2">{issue.summary}</p>
                        </TableCell>
                        <TableCell>
                          <div className="flex flex-wrap gap-1 max-w-xs">
                            {issue.suggestedLabels.map((label) => (
                              <Badge key={label} variant="secondary" className="text-xs">
                                {label}
                              </Badge>
                            ))}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className={`flex items-center space-x-1 ${getPriorityColor(issue.priority)}`}>
                            <PriorityIcon className="h-4 w-4" />
                            <span className="text-sm font-medium capitalize">{issue.priority}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          {issue.status === 'applied' ? (
                            <Badge variant="default" className="bg-accent text-accent-foreground">
                              <CheckCircle className="h-3 w-3 mr-1" />
                              Applied
                            </Badge>
                          ) : (
                            <Button
                              size="sm"
                              onClick={() => applyLabels(issue.id)}
                              disabled={applyingLabels === issue.id}
                              className="transition-smooth"
                            >
                              {applyingLabels === issue.id ? (
                                <>
                                  <RefreshCw className="mr-1 h-3 w-3 animate-spin" />
                                  Applying...
                                </>
                              ) : (
                                <>
                                  <Tag className="mr-1 h-3 w-3" />
                                  Apply Labels
                                </>
                              )}
                            </Button>
                          )}
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        ) : selectedRepo ? (
          <Card className="shadow-card border-border/50 animate-fade-in">
            <CardContent className="p-12 text-center">
              <AlertTriangle className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">No Issues Found</h3>
              <p className="text-muted-foreground mb-6">
                No issues found for <span className="font-semibold">{selectedRepo.name}</span>.
              </p>
            </CardContent>
          </Card>
        ) : null}
      </div>
    </div>
  );
};

export default Issues;