"use client";

import {
  createContext,
  Dispatch,
  ReactNode,
  useContext,
  useReducer,
} from "react";

export type Student = {
  name: string;
  isActive: boolean;
  country: string;
};

type GlobalState = {
  cohorte: string;
  students: Student[];
  userSelected: Student | Record<string, never>;
};

type Action = {
  type: "SET_USER_SELECTED";
  payload: Student;
};

const storeInitial: GlobalState = {
  cohorte: "Latam 01",
  students: [
    {
      name: "Ana Torres",
      isActive: true,
      country: "Chile",
    },
    {
      name: "Luis Martinez",
      isActive: false,
      country: "Argentina",
    },
    {
      name: "Camila Rojas",
      isActive: true,
      country: "Peru",
    },
    {
      name: "Javier Gomez",
      isActive: false,
      country: "Colombia",
    },
    {
      name: "Sofia Herrera",
      isActive: true,
      country: "Mexico",
    },
  ],
  userSelected: {},
};

function globalReducer(state: GlobalState, action: Action): GlobalState {
  switch (action.type) {
    case "SET_USER_SELECTED":
      return {
        ...state,
        userSelected: action.payload,
      };
    default:
      return state;
  }
}

type GlobalContextType = {
  store: GlobalState;
  dispatch: Dispatch<Action>;
};

const GlobalContext = createContext<GlobalContextType | undefined>(undefined);

export function GlobalProvider({ children }: { children: ReactNode }) {
  const [store, dispatch] = useReducer(globalReducer, storeInitial);

  return (
    <GlobalContext.Provider value={{ store, dispatch }}>
      {children}
    </GlobalContext.Provider>
  );
}

export function useGlobalContext() {
  const context = useContext(GlobalContext);

  if (!context) {
    throw new Error("useGlobalContext debe usarse dentro de GlobalProvider");
  }

  return context;
}