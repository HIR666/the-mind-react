import { redirectDocument } from 'react-router-dom';
import { axiosClient } from '../../services/axiosClient';

/** Local cookie authentication needs the frontend and API on the same site. */
export function ensureAdminOrigin() {
  if (!import.meta.env.DEV) return null;
  const api = new URL(axiosClient.defaults.baseURL || '/api', window.location.origin);
  if (api.hostname !== 'the-mind-laravel.test' || window.location.hostname === api.hostname) return null;
  const admin = new URL(window.location.href);
  admin.hostname = api.hostname;
  admin.protocol = api.protocol;
  return redirectDocument(admin.href);
}
