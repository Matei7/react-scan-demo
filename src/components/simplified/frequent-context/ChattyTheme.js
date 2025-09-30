import React from 'react';

const ThemeContext = React.createContext(null);

const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = React.useState('light');

  React.useEffect(() => {
    const interval = setInterval(() => {
      setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

const ThemedComponent = () => {
  const { theme } = React.useContext(ThemeContext);
  console.log('ThemedComponent render', theme);
  return (
    <div style={{ background: theme === 'light' ? '#fff' : '#333', color: theme === 'light' ? '#000' : '#fff' }}>
      Current theme: {theme}
    </div>
  );
};

const PassiveChild = () => {
  console.log('PassiveChild render');
  return <div>I do not read context but still re-render.</div>;
};

const ChattyTheme = () => {
  return (
    <ThemeProvider>
      {/* Issue: Every child re-renders on context churn, even the passive one */}
      <ThemedComponent />
      <PassiveChild />
    </ThemeProvider>
  );
};

export default ChattyTheme;
