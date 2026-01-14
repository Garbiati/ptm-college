'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils';

export const Header = () => {
  const pathname = usePathname();
  const { user, isAuthenticated, logout } = useAuth();

  const navigation = [
    { name: 'Início', href: '/', show: true },
    { name: 'Treinamentos', href: '/training', show: isAuthenticated },
    { name: 'Meu Progresso', href: '/progress', show: isAuthenticated && user?.role === 'doctor' },
    { name: 'Gerenciar', href: '/admin', show: isAuthenticated && user?.role === 'director' },
  ];

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <Image 
              src="/icon.png" 
              alt="Portal Telemedicina" 
              width={40} 
              height={40}
              className="w-10 h-10"
            />
            <div>
              <span className="font-bold text-lg text-[#4A9BD9]">Portal Treinamentos</span>
              <span className="hidden sm:block text-xs text-gray-500">Portal Telemedicina</span>
            </div>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navigation
              .filter(item => item.show)
              .map(item => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200',
                    pathname === item.href
                      ? 'bg-[#4A9BD9]/10 text-[#4A9BD9]'
                      : 'text-[#0D2137] hover:bg-[#4A9BD9]/5 hover:text-[#4A9BD9]'
                  )}
                >
                  {item.name}
                </Link>
              ))}
          </nav>

          {/* User Menu */}
          <div className="flex items-center gap-4">
            {isAuthenticated ? (
              <div className="flex items-center gap-3">
                <div className="hidden sm:block text-right">
                  <p className="text-sm font-medium text-[#0D2137]">{user?.name}</p>
                  <p className="text-xs text-gray-500">
                    {user?.role === 'director' ? 'Diretor' : 'Médico'}
                  </p>
                </div>
                <div className="w-10 h-10 bg-[#4A9BD9]/10 rounded-full flex items-center justify-center">
                  <span className="text-[#4A9BD9] font-semibold">
                    {user?.name?.charAt(0) || 'U'}
                  </span>
                </div>
                <button
                  onClick={logout}
                  className="text-sm text-gray-500 hover:text-[#4A9BD9] transition-colors"
                >
                  Sair
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                className="px-4 py-2 bg-[#4A9BD9] text-white rounded-lg text-sm font-medium hover:bg-[#3B8BC9] transition-colors shadow-sm"
              >
                Entrar
              </Link>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
