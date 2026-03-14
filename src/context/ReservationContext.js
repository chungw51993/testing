import React, { createContext, useContext, useReducer, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const ReservationContext = createContext();

const STORAGE_KEY = 'basketball_reservations';

function reservationReducer(state, action) {
  switch (action.type) {
    case 'LOAD_RESERVATIONS':
      return { ...state, reservations: action.payload, loaded: true };
    case 'ADD_RESERVATION': {
      const newReservations = [...state.reservations, action.payload];
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newReservations));
      return { ...state, reservations: newReservations };
    }
    case 'CANCEL_RESERVATION': {
      const filtered = state.reservations.filter((r) => r.id !== action.payload);
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
      return { ...state, reservations: filtered };
    }
    default:
      return state;
  }
}

export function ReservationProvider({ children }) {
  const [state, dispatch] = useReducer(reservationReducer, {
    reservations: [],
    loaded: false,
  });

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then((data) => {
      dispatch({
        type: 'LOAD_RESERVATIONS',
        payload: data ? JSON.parse(data) : [],
      });
    });
  }, []);

  const addReservation = (reservation) => {
    dispatch({
      type: 'ADD_RESERVATION',
      payload: { ...reservation, id: Date.now().toString() },
    });
  };

  const cancelReservation = (id) => {
    dispatch({ type: 'CANCEL_RESERVATION', payload: id });
  };

  const getReservationsForCourt = (courtId, date) => {
    return state.reservations.filter(
      (r) => r.courtId === courtId && r.date === date
    );
  };

  return (
    <ReservationContext.Provider
      value={{
        reservations: state.reservations,
        loaded: state.loaded,
        addReservation,
        cancelReservation,
        getReservationsForCourt,
      }}
    >
      {children}
    </ReservationContext.Provider>
  );
}

export function useReservations() {
  const context = useContext(ReservationContext);
  if (!context) {
    throw new Error('useReservations must be used within a ReservationProvider');
  }
  return context;
}
