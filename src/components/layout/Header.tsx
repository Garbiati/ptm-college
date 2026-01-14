'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils';

export const Header = () => {
  const pathname = usePathname();
  const { user, isAuthenticated, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigation = [
    { name: 'Início', href: '/', show: true },
    { name: 'Treinamentos', href: '/training', show: isAuthenticated },
    { name: 'Meu Progresso', href: '/progress', show: isAuthenticated && user?.role === 'doctor' },
    { name: 'Gerenciar', href: '/admin', show: isAuthenticated && user?.role === 'director' },
  ];

  const visibleNavigation = navigation.filter(item => item.show);

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 sm:gap-3">
            <Image
              src="/icon.png"
              alt="Portal Telemedicina"
              width={40}
              height={40}
              className="w-8 h-8 sm:w-10 sm:h-10"
            />
            <div>
              <span className="font-bold text-base sm:text-lg text-[#4A9BD9]">
                Portal Treinamentos
              </span>
              <span className="hidden sm:block text-xs text-gray-500">Portal Telemedicina</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {visibleNavigation.map(item => (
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

          {/* User Menu & Mobile Toggle */}
          <div className="flex items-center gap-2 sm:gap-4">
            {isAuthenticated ? (
              <div className="flex items-center gap-2 sm:gap-3">
                <div className="hidden sm:block text-right">
                  <p className="text-sm font-medium text-[#0D2137]">{user?.name}</p>
                  <p className="text-xs text-gray-500">
                    {user?.role === 'director' ? 'Diretor' : 'Médico'}
                  </p>
                </div>
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-[#4A9BD9]/10 rounded-full flex items-center justify-center">
                  <span className="text-[#4A9BD9] font-semibold text-sm sm:text-base">
                    {user?.name?.charAt(0) || 'U'}
                  </span>
                </div>
                <button
                  onClick={logout}
                  className="hidden sm:block text-sm text-gray-500 hover:text-[#4A9BD9] transition-colors"
                >
                  Sair
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                className="px-3 sm:px-4 py-1.5 sm:py-2 bg-[#4A9BD9] text-white rounded-lg text-sm font-medium hover:bg-[#3B8BC9] transition-colors shadow-sm"
              >
                Entrar
              </Link>
            )}

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100"
              aria-label="Menu"
            >
              {mobileMenuOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden py-4 border-t border-gray-100">
            <div className="flex flex-col gap-1">
              {visibleNavigation.map(item => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    'px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200',
                    pathname === item.href
                      ? 'bg-[#4A9BD9]/10 text-[#4A9BD9]'
                      : 'text-[#0D2137] hover:bg-[#4A9BD9]/5'
                  )}
                >
                  {item.name}
                </Link>
              ))}
              {isAuthenticated && (
                <button
                  onClick={() => {
                    logout();
                    setMobileMenuOpen(false);
                  }}
                  className="px-4 py-3 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 text-left"
                >
                  Sair
                </button>
              )}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};
