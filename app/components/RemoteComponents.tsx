"use client";

import { lazy } from "react";
import { loadRemoteModule } from "~/utils/loadRemoteModule";

/**
 * Remote Components from atomic-shared via Module Federation
 * 
 * These components are marked with "use client" because:
 * - They are loaded dynamically from a remote source
 * - They use React hooks and interactive features
 * - Module Federation works on the client side
 */

export const RemoteButton = lazy(() =>
  loadRemoteModule("./Button").then((m) => ({ default: m.Button }))
);

export const RemoteInput = lazy(() =>
  loadRemoteModule("./Input").then((m) => ({ default: m.Input }))
);

export const RemoteLabel = lazy(() =>
  loadRemoteModule("./Label").then((m) => ({ default: m.Label }))
);

export const RemoteFormField = lazy(() =>
  loadRemoteModule("./FormField").then((m) => ({ default: m.FormField }))
);

export const RemoteUserForm = lazy(() =>
  loadRemoteModule("./UserForm").then((m) => ({ default: m.UserForm }))
);

export const RemoteUserCard = lazy(() =>
  loadRemoteModule("./UserCard").then((m) => ({ default: m.UserCard }))
);

export const RemoteConfirmDialog = lazy(() =>
  loadRemoteModule("./ConfirmDialog").then((m) => ({ default: m.ConfirmDialog }))
);

// Re-export types
export type { ButtonProps } from "atomicShared/Button";
export type { InputProps } from "atomicShared/Input";
export type { LabelProps } from "atomicShared/Label";
export type { FormFieldProps } from "atomicShared/FormField";
export type { UserFormProps } from "atomicShared/UserForm";
export type { UserCardProps } from "atomicShared/UserCard";
export type { ConfirmDialogProps } from "atomicShared/ConfirmDialog";
