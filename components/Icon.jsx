import { ICONS } from '../lib/icons';

export default function Icon({ name, size }) {
  return (
    <svg
      className="ic"
      viewBox="0 0 24 24"
      aria-hidden="true"
      style={size ? { width: size, height: size } : undefined}
      dangerouslySetInnerHTML={{ __html: ICONS[name] || '' }}
    />
  );
}
