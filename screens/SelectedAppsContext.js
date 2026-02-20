import React, { createContext, useState } from 'react';

export const SelectedAppsContext = createContext();

export const SelectedAppsProvider = ({ children }) => {
  const [selectedApps, setSelectedApps] = useState([]);

  const addApp = (app) => {
    setSelectedApps((prev) =>
      prev.find(a => a.packageName === app.packageName)
        ? prev
        : [...prev, app]
    );
  };

  const removeApp = (packageName) => {
    setSelectedApps((prev) =>
      prev.filter(app => app.packageName !== packageName)
    );
  };

  return (
    <SelectedAppsContext.Provider value={{ selectedApps, addApp, removeApp }}>
      {children}
    </SelectedAppsContext.Provider>
  );
};
