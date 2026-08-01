import React from "react";
import { TrainingProvider } from "../contexts/TrainingContext";

export const AppProviders: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <TrainingProvider>{children}</TrainingProvider>;
};
