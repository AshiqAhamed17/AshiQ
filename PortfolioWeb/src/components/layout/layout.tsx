import React from "react";

interface LayoutProps {
  children: React.ReactNode;
  showHeader?: boolean;
  title?: string;
  subtitle?: string;
  wide?: boolean;
}

const Layout = ({ children, showHeader, title, subtitle, wide = false }: LayoutProps) => {
  const maxWidth = wide ? "md:max-w-6xl" : "md:max-w-4xl";

  return (
    <div className="my-6">
      {showHeader && (
        <header className={`${maxWidth} md:mx-auto px-2 md:px-0 space-y-2 my-6 font-mono`}>
          <h1 className="text-2xl uppercase">{title}</h1>
          <p>{subtitle}</p>
        </header>
      )}
      <div className={`flex flex-col ${maxWidth} mx-auto`}>{children}</div>
    </div>
  );
};

export default Layout;
