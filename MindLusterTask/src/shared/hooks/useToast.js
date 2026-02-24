"use client";

import * as React from "react";

const TOAST_LIMIT = 1;
const TOAST_REMOVE_DELAY = 5000;

let count = 0;

function genId() {
  count = (count + 1) % Number.MAX_SAFE_INTEGER;
  return count.toString();
}

const toastState = {
  listeners: new Set(),
  toasts: [],
};

function dispatch(action) {
  toastState.listeners.forEach((listener) => {
    listener(action);
  });
}

function addToRemoveQueue(toastId) {
  setTimeout(() => {
    dispatch({ type: "REMOVE_TOAST", toastId });
  }, TOAST_REMOVE_DELAY);
}

function reducer(state, action) {
  switch (action.type) {
    case "ADD_TOAST":
      return [
        ...state.slice(0, TOAST_LIMIT - 1),
        { ...action.toast, id: action.toast.id ?? genId() },
      ];
    case "UPDATE_TOAST":
      return state.map((t) =>
        t.id === action.toast.id ? { ...t, ...action.toast } : t
      );
    case "DISMISS_TOAST": {
      const { toastId } = action;
      if (toastId) {
        addToRemoveQueue(toastId);
        return state.map((t) =>
          t.id === toastId ? { ...t, open: false } : t
        );
      }
      return state.map((t) => ({ ...t, open: false }));
    }
    case "REMOVE_TOAST":
      if (action.toastId === undefined) {
        return [];
      }
      return state.filter((t) => t.id !== action.toastId);
    default:
      return state;
  }
}

function addToast(props) {
  const id = genId();
  const update = (props) =>
    dispatch({
      type: "UPDATE_TOAST",
      toast: { ...props, id },
    });
  const dismiss = () => dispatch({ type: "DISMISS_TOAST", toastId: id });

  dispatch({
    type: "ADD_TOAST",
    toast: {
      ...props,
      id,
      open: true,
      onOpenChange: (open) => {
        if (!open) dismiss();
      },
    },
  });

  return {
    id,
    dismiss,
    update,
  };
}

function toast(props) {
  return addToast(props);
}

function useToast() {
  const [state, setState] = React.useState(toastState.toasts);

  React.useEffect(() => {
    const listener = (action) => {
      toastState.toasts = reducer(toastState.toasts, action);
      setState([...toastState.toasts]);
    };
    toastState.listeners.add(listener);
    return () => toastState.listeners.delete(listener);
  }, []);

  return {
    toasts: state,
    toast,
    dismiss: (toastId) => dispatch({ type: "DISMISS_TOAST", toastId }),
  };
}

export { useToast, toast };
