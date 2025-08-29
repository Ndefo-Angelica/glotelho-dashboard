import { Button } from '../ui/button';
import { Menu, LogOut } from 'lucide-react';

interface User {
  email: string;
  name: string;
  role: 'admin' | 'agent' | null;
  permissions: string[];
}

interface HeaderProps {
  user?: User | null;
  onLogout?: () => void;
  title?: string;
  subtitle?: string;
  showBackButton?: boolean;
  onBack?: () => void;
  isSidebarOpen?: boolean;
  toggleSidebar?: () => void;
}

export function Header({
  user,
  onLogout,
  title = 'Glotelho',
  subtitle = 'AI Support System',
  showBackButton = false,
  onBack,
  isSidebarOpen,
  toggleSidebar,
}: HeaderProps) {
  return (
    <header className="bg-[#000A2B] border-b border-[#1e40af]">
      <div className="max-w-8xl mx-auto p-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            {showBackButton && onBack && (
              <Button
                variant="ghost"
                size="sm"
                onClick={onBack}
                className="text-white hover:bg-white/10 mr-4"
              >
                ← Back
              </Button>
            )}

            <div className="flex items-center space-x-3">
              {toggleSidebar && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={toggleSidebar}
                  className="h-8 w-8 p-0 text-white hover:bg-white/10"
                  aria-label={isSidebarOpen ? 'Close sidebar' : 'Open sidebar'}
                >
                  <Menu className="h-5 w-5" />
                </Button>
              )}
              <img
                src="glotelho-logo.png"
                alt="Glotelho Logo"
                className="w-10 h-10 rounded-full"
              />
              <div>
                <h1 className="text-sm font-bold text-white">{title}</h1>
                <p className="text-xs text-[#C89F3C] font-medium">{subtitle}</p>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            {user ? (
              <div className="flex items-center space-x-3">
                <div className="text-right">
                  <p className="text-sm font-medium text-white">{user.name}</p>
                  <p className="text-xs text-[#C89F3C]">
                    {user.role === 'admin' ? 'Administrator' : 'Support Agent'}
                  </p>
                </div>
                {onLogout && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={onLogout}
                    className="border-red-300 text-red-200 hover:bg-red-50 hover:text-red-600"
                  >
                    <LogOut className="w-4 h-4 mr-1" />
                    Logout
                  </Button>
                )}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </header>
  );
}