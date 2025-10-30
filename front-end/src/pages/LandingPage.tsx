import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { GitBranch, Code, AlertTriangle, Zap, ArrowRight, Github, Star, Users } from 'lucide-react';

const LandingPage = () => {
  const features = [
    {
      icon: AlertTriangle,
      title: 'Intelligent Issue Triage',
      description: 'Automatically categorize and prioritize GitHub issues with AI-powered analysis and smart labeling.',
      color: 'from-orange-500 to-red-500'
    },
    {
      icon: Code,
      title: 'Advanced Code Review',
      description: 'Get comprehensive code analysis with bug detection, style suggestions, and performance insights.',
      color: 'from-blue-500 to-purple-500'
    },
    {
      icon: Zap,
      title: 'Lightning Fast',
      description: 'Process hundreds of issues and files in seconds with our optimized AI algorithms.',
      color: 'from-yellow-500 to-orange-500'
    }
  ];

  const stats = [
    { label: 'Issues Processed', value: '10K+', icon: AlertTriangle },
    { label: 'Files Reviewed', value: '5K+', icon: Code },
    { label: 'Happy Developers', value: '500+', icon: Users },
    { label: 'GitHub Stars', value: '1.2K', icon: Star }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="container mx-auto px-4 py-20">
          <div className="text-center max-w-4xl mx-auto animate-fade-in">
            <div className="flex items-center justify-center mb-6">
              <GitBranch className="h-12 w-12 text-primary mr-4" />
              <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                GitFlow Assist
              </h1>
            </div>
            
            <h2 className="text-2xl md:text-3xl font-semibold text-foreground mb-6">
              Supercharge Your Development Workflow
            </h2>
            
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
              Transform your GitHub workflow with AI-powered issue triage and code review. 
              Save hours of manual work and maintain code quality effortlessly.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <Button size="lg" asChild className="gradient-primary hover-glow transition-smooth text-lg px-8 py-6">
                <Link to="/signup">
                  Get Started Free
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild className="text-lg px-8 py-6 transition-smooth">
                <Link to="/signin">
                  Sign In
                </Link>
              </Button>
            </div>

            <div className="flex items-center justify-center space-x-6 text-sm text-muted-foreground">
              <div className="flex items-center">
                <Github className="h-4 w-4 mr-1" />
                GitHub Integration
              </div>
              <div className="flex items-center">
                <Zap className="h-4 w-4 mr-1" />
                AI-Powered
              </div>
              <div className="flex items-center">
                <Star className="h-4 w-4 mr-1" />
                Free to Start
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in">
            <h3 className="text-3xl font-bold text-foreground mb-4">
              Powerful Features for Modern Development
            </h3>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Everything you need to streamline your GitHub workflow and maintain high code quality
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card 
                key={feature.title}
                className="shadow-elegant border-border/50 hover-glow transition-smooth animate-scale-in group"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <CardHeader>
                  <div className={`inline-flex p-3 rounded-lg bg-gradient-to-br ${feature.color} text-white w-fit mb-4`}>
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <CardTitle className="text-xl text-foreground group-hover:text-primary transition-colors">
                    {feature.title}
                  </CardTitle>
                  <CardDescription className="text-muted-foreground">
                    {feature.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section (commented out)
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in">
            <h3 className="text-3xl font-bold text-foreground mb-4">
              Trusted by Developers Worldwide
            </h3>
            <p className="text-lg text-muted-foreground">
              Join thousands of developers who have transformed their workflow
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <Card 
                key={stat.label}
                className="shadow-card border-border/50 hover-scale transition-smooth animate-scale-in text-center"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-6">
                  <stat.icon className="h-8 w-8 text-primary mx-auto mb-3" />
                  <p className="text-3xl font-bold text-foreground mb-1">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
      */}

      {/* CTA Section */}


      {      /* 
      
      
       <section className="py-20 bg-gradient-to-r from-card to-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto animate-fade-in">
            <h3 className="text-3xl font-bold text-foreground mb-4">
              Ready to Transform Your Workflow?
            </h3>
            <p className="text-lg text-muted-foreground mb-8">
              Join the developer productivity revolution. Start automating your GitHub workflow today.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" asChild className="gradient-primary hover-glow transition-smooth text-lg px-8 py-6">
                <Link to="/signup">
                  Start Free Trial
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Badge variant="secondary" className="text-sm px-4 py-2">
                No credit card required
              </Badge>
            </div>
          </div>
        </div>
      </section>*/}
     
    </div>
  );
};

export default LandingPage;