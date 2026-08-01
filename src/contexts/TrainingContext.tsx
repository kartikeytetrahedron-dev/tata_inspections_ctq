import React, { createContext, useState, useRef } from "react";

type Employee = {
  name: string;
  empId: string;
  image?: string;
};

type Result = {
  score: number;
  accuracy: number;
  correctSteps: number;
  wrongSteps: number;
  timeTaken: number;
};

type TrainingContextType = {
  employee: Employee | null;
  result: Result | null;

  setEmployee: (data: Employee) => void;

  recordCorrect: () => void;
  recordWrong: () => void;

  startTimer: () => void;
  stopTimer: () => number;

  finalizeResult: () => Result | null; // ✅ FIXED
  reset: () => void;
};

export const TrainingContext = createContext<TrainingContextType>(
  {} as TrainingContextType
);

export const TrainingProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [employee, setEmployeeState] = useState<Employee | null>(null);
  const [result, setResultState] = useState<Result | null>(null);

  const correctStepsRef = useRef(0);
  const wrongStepsRef = useRef(0);
  const startTimeRef = useRef<number | null>(null);

  /* ================= TIMER ================= */

  const startTimer = () => {
    startTimeRef.current = Date.now();
  };

  const stopTimer = () => {
    if (!startTimeRef.current) return 0;
    return Math.floor((Date.now() - startTimeRef.current) / 1000);
  };

  /* ================= TRACKING ================= */

  const recordCorrect = () => {
    correctStepsRef.current += 1;
  };

  const recordWrong = () => {
    wrongStepsRef.current += 1;
  };

  /* ================= FINAL RESULT (NO STORAGE) ================= */

  const finalizeResult = (): Result | null => {
    if (!employee) return null;

    const correctSteps = correctStepsRef.current;
    const wrongSteps = wrongStepsRef.current;
    const timeTaken = stopTimer();

    const totalSteps = 8;
    const accuracy = (correctSteps / totalSteps) * 100;

    let score = accuracy - wrongSteps * 5;
    score += Math.max(0, 20 - timeTaken);

    const finalResult: Result = {
      score: Math.max(0, Math.round(score)),
      accuracy: Math.round(accuracy),
      correctSteps,
      wrongSteps,
      timeTaken,
    };

    setResultState(finalResult);

    return finalResult;
  };

  /* ================= RESET ================= */

  const reset = () => {
    correctStepsRef.current = 0;
    wrongStepsRef.current = 0;
    startTimeRef.current = null;
    setResultState(null);
  };

  return (
    <TrainingContext.Provider
      value={{
        employee,
        result,

        setEmployee: setEmployeeState,

        recordCorrect,
        recordWrong,

        startTimer,
        stopTimer,

        finalizeResult, // ✅ correct export
        reset,
      }}
    >
      {children}
    </TrainingContext.Provider>
  );
};