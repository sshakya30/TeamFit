import { UserButton, OrganizationSwitcher } from '@clerk/clerk-react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/dashboard" className="flex items-center space-x-2">
            <div className="text-2xl font-bold text-primary-600">TeamFit</div>
          </Link>

          {/* Right side */}
          <div className="flex items-center space-x-4">
            <OrganizationSwitcher
              appearance={{
                elements: {
                  rootBox: 'flex items-center',
                },
              }}
            />
            <UserButton
              appearance={{
                elements: {
                  avatarBox: 'h-10 w-10',
                },
              }}
              afterSignOutUrl="/"
            />
          </div>
        </div>
      </div>
    </nav>
  );
}
