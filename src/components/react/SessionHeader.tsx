import { useAuthentication } from '@/stores/react/useAuthentication';

type Props = { signedIn: boolean };

export default function SessionHeader({ signedIn }: Props) {
  const toggleSession = () => {
    const store = useAuthentication.getState();
    if (signedIn) store.endDemoSession();
    else store.startDemoSession();
    window.location.reload();
  };

  return (
    <header className="shell-header">
      <a href="/sample-one">SSR Microfrontend Architecture</a>
      <nav aria-label="Sample routes">
        <a href="/sample-one">React sample</a>
        <a href="/sample-two">Vue sample</a>
      </nav>
      <span>{signedIn ? 'Demo session active' : 'Anonymous visitor'}</span>
      <button type="button" onClick={toggleSession}>
        {signedIn ? 'End demo session' : 'Start demo session'}
      </button>
    </header>
  );
}
