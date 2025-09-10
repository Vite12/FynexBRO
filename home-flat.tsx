export default function Home() {
  const handleInviteBot = () => {
    const DISCORD_BOT_INVITE_URL = 'https://discord.com/api/oauth2/authorize?client_id=YOUR_BOT_ID&permissions=YOUR_PERMISSIONS&scope=bot%20applications.commands';
    window.open(DISCORD_BOT_INVITE_URL, '_blank');
  };

  const handleJoinSupport = () => {
    const DISCORD_SUPPORT_SERVER_URL = 'https://discord.gg/YOUR_SUPPORT_SERVER';
    window.open(DISCORD_SUPPORT_SERVER_URL, '_blank');
  };

  return (
    <div className="min-h-screen bg-background text-foreground gradient-bg">
      {/* Hero Section */}
      <section className="pt-24 pb-20 px-6">
        <div className="container mx-auto text-center">
          <div className="animate-fade-in">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent leading-tight">
              Meet Fynex
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground mb-4 max-w-3xl mx-auto">
              The Ultimate Discord Bot for 
              <span className="text-primary font-semibold"> Chat Rewards</span> & 
              <span className="text-secondary font-semibold"> Giveaways</span>
            </p>
            
            <p className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto">
              Engage your community with automated rewards, exciting giveaways, stickied messages, comprehensive logs, and so much more.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button 
                onClick={handleInviteBot}
                className="px-8 py-4 hero-gradient text-white font-bold text-lg rounded-xl hover:shadow-xl hover:shadow-primary/30 transition-all duration-300 hover:scale-105 min-w-[200px]"
                data-testid="button-invite-bot-hero"
              >
                🚀 Invite Fynex Now
              </button>
              <button 
                onClick={handleJoinSupport}
                className="px-8 py-4 bg-card border border-border text-card-foreground font-semibold text-lg rounded-xl hover:bg-muted transition-all duration-300 hover:scale-105 min-w-[200px]"
                data-testid="button-join-support-hero"
              >
                💬 Join Support Server
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Powerful Features
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Everything you need to create an engaging and rewarding Discord community experience.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-card border border-border rounded-2xl p-8 hover:bg-muted/50 transition-all duration-500 hover:scale-105 hover:shadow-xl group transform hover:-translate-y-2" data-testid="feature-card-0">
              <div className="mb-4 group-hover:scale-110 transition-transform duration-500">
                <div className="w-12 h-12 mx-auto bg-gradient-to-r from-primary to-secondary rounded-lg flex items-center justify-center text-2xl">
                  🎁
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-card-foreground">
                Chat Rewards
              </h3>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Automatically reward active members with points, roles, or custom prizes for engaging in chat conversations.
              </p>
            </div>

            <div className="bg-card border border-border rounded-2xl p-8 hover:bg-muted/50 transition-all duration-500 hover:scale-105 hover:shadow-xl group transform hover:-translate-y-2" data-testid="feature-card-1">
              <div className="mb-4 group-hover:scale-110 transition-transform duration-500">
                <div className="w-12 h-12 mx-auto bg-gradient-to-r from-primary to-secondary rounded-lg flex items-center justify-center text-2xl">
                  🎉
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-card-foreground">
                Giveaways
              </h3>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Create exciting giveaways with custom entry requirements, multiple winners, and automatic prize distribution.
              </p>
            </div>

            <div className="bg-card border border-border rounded-2xl p-8 hover:bg-muted/50 transition-all duration-500 hover:scale-105 hover:shadow-xl group transform hover:-translate-y-2" data-testid="feature-card-2">
              <div className="mb-4 group-hover:scale-110 transition-transform duration-500">
                <div className="w-12 h-12 mx-auto bg-gradient-to-r from-primary to-secondary rounded-lg flex items-center justify-center text-2xl">
                  📌
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-card-foreground">
                Stickied Messages
              </h3>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Keep important announcements visible with smart stickied messages that auto-refresh and stay on top.
              </p>
            </div>

            <div className="bg-card border border-border rounded-2xl p-8 hover:bg-muted/50 transition-all duration-500 hover:scale-105 hover:shadow-xl group transform hover:-translate-y-2" data-testid="feature-card-3">
              <div className="mb-4 group-hover:scale-110 transition-transform duration-500">
                <div className="w-12 h-12 mx-auto bg-gradient-to-r from-primary to-secondary rounded-lg flex items-center justify-center text-2xl">
                  📊
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-card-foreground">
                Advanced Logs
              </h3>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Comprehensive logging system that tracks member activity, moderation actions, and server events with detailed analytics.
              </p>
            </div>

            <div className="bg-card border border-border rounded-2xl p-8 hover:bg-muted/50 transition-all duration-500 hover:scale-105 hover:shadow-xl group transform hover:-translate-y-2" data-testid="feature-card-4">
              <div className="mb-4 group-hover:scale-110 transition-transform duration-500">
                <div className="w-12 h-12 mx-auto bg-gradient-to-r from-primary to-secondary rounded-lg flex items-center justify-center text-2xl">
                  🛡️
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-card-foreground">
                Moderation Tools
              </h3>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Powerful moderation features with auto-moderation, warning systems, and customizable punishment workflows.
              </p>
            </div>

            <div className="bg-card border border-border rounded-2xl p-8 hover:bg-muted/50 transition-all duration-500 hover:scale-105 hover:shadow-xl group transform hover:-translate-y-2" data-testid="feature-card-5">
              <div className="mb-4 group-hover:scale-110 transition-transform duration-500">
                <div className="w-12 h-12 mx-auto bg-gradient-to-r from-primary to-secondary rounded-lg flex items-center justify-center text-2xl">
                  ⚡
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-card-foreground">
                Lightning Fast
              </h3>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Built for performance with 99.9% uptime, instant command responses, and reliable real-time processing.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-card/30">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Ready to Transform Your Server?
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join thousands of Discord servers already using Fynex to create more engaging communities.
          </p>
          <button 
            onClick={handleInviteBot}
            className="px-12 py-4 hero-gradient text-white font-bold text-xl rounded-xl hover:shadow-xl hover:shadow-primary/30 transition-all duration-300 hover:scale-105"
            data-testid="button-invite-bot-cta"
          >
            🚀 Add Fynex to Your Server
          </button>
        </div>
      </section>
    </div>
  );
}