import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { AlertTriangle, Code, ArrowRight, Github, Zap, Target } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

const Dashboard = () => {
  const { user } = useAuth();

  const services = [
    {
      id: 'triage',
      title: 'Issue Triage & Summarization',
      description: 'Automatically fetch, analyze, and categorize GitHub issues with AI-powered summaries and smart label suggestions.',
      icon: AlertTriangle,
      to: '/issues',
      color: 'from-orange-500 to-red-500',
      features: ['AI Summaries', 'Auto Labels', 'Priority Detection']
    },
    {
      id: 'review',
      title: 'File Code Review',
      description: 'Get comprehensive code analysis with bug detection, style suggestions, and optimization recommendations.',
      icon: Code,
      to: '/review',
      color: 'from-blue-500 to-purple-500',
      features: ['Bug Detection', 'Style Guide', 'Performance Tips']
    }
  ];

  const stats = [
    { label: 'Issues Triaged', value: '1,247', icon: Target },
    { label: 'Files Reviewed', value: '892', icon: Code },
    { label: 'Time Saved', value: '156h', icon: Zap }
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-4xl font-bold text-foreground mb-2">
                Hi {user?.githubUsername || 'Developer'} 👋
              </h1>
              <p className="text-xl text-muted-foreground">
                Choose a service to streamline your workflow
              </p>
            </div>
            <Badge variant="secondary" className="text-sm">
              <Github className="h-4 w-4 mr-1" />
              Connected
            </Badge>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 animate-fade-in">
          {stats.map((stat, index) => (
            <Card key={stat.label} className="shadow-card border-border/50 hover-scale transition-smooth">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                    <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                  </div>
                  <stat.icon className="h-8 w-8 text-primary" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <Card 
              key={service.id} 
              className="shadow-elegant border-border/50 hover-glow transition-smooth animate-scale-in group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between">
                  <div className={`p-3 rounded-lg bg-gradient-to-br ${service.color} text-white`}>
                    <service.icon className="h-6 w-6" />
                  </div>
                  <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
                <CardTitle className="text-xl text-foreground">{service.title}</CardTitle>
                <CardDescription className="text-muted-foreground">
                  {service.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {service.features.map((feature) => (
                      <Badge key={feature} variant="secondary" className="text-xs">
                        {feature}
                      </Badge>
                    ))}
                  </div>
                  <Button asChild className="w-full gradient-primary">
                    <Link to={service.to}>
                      Get Started
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Recent Activity */}
        <Card className="mt-8 shadow-card border-border/50 animate-fade-in">
          <CardHeader>
            <CardTitle className="text-foreground">Recent Activity</CardTitle>
            <CardDescription>Your latest workflow automations</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { action: 'Triaged 12 issues', repo: 'awesome-project', time: '2 hours ago', type: 'triage' },
                { action: 'Reviewed auth.ts', repo: 'web-app', time: '4 hours ago', type: 'review' },
                { action: 'Applied labels to #247', repo: 'awesome-project', time: '6 hours ago', type: 'triage' }
              ].map((activity, index) => (
                <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                  <div className="flex items-center space-x-3">
                    {activity.type === 'triage' ? (
                      <AlertTriangle className="h-4 w-4 text-orange-500" />
                    ) : (
                      <Code className="h-4 w-4 text-blue-500" />
                    )}
                    <div>
                      <p className="text-sm font-medium text-foreground">{activity.action}</p>
                      <p className="text-xs text-muted-foreground">{activity.repo}</p>
                    </div>
                  </div>
                  <span className="text-xs text-muted-foreground">{activity.time}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;