'use client';

import { AppProvider, useApp } from './AppProvider';
import Header from './Header';
import Footer from './Footer';
import Home from './Home';
import FindDoctor from './FindDoctor';
import Specialties from './Specialties';
import Dashboard from './Dashboard';
import HealthTips from './HealthTips';
import About from './About';
import Contact from './Contact';
import Modal from './Modal';
import AuthDialog from './AuthDialog';
import SignInPrompt from './SignInPrompt';
import BookingDialog from './BookingDialog';
import CancelDialog from './CancelDialog';
import ProfileDialog from './ProfileDialog';
import ReadingDialog from './ReadingDialog';
import Tour from './Tour';
import Toast from './Toast';

function Shell() {
  const { view, dialog, closeDialog, tourOn } = useApp();

  return (
    <>
      <Header />
      <main>
        {/* Pages stay mounted (just hidden) so search results are kept when you switch pages */}
        <section id="v-home" hidden={view !== 'home'}><Home /></section>
        <section id="v-find" hidden={view !== 'find'}><FindDoctor /></section>
        <section id="v-spec" hidden={view !== 'spec'}><Specialties /></section>
        <section id="v-appts" hidden={view !== 'appts'}>
          <div className="hero"><h1>My health dashboard</h1><p>Your profile, appointments, health readings and full history in one place. Saved in this browser only.</p></div>
          {view === 'appts' && <Dashboard />}
        </section>
        <section id="v-tips" hidden={view !== 'tips'}><HealthTips active={view === 'tips'} /></section>
        <section id="v-about" hidden={view !== 'about'}><About /></section>
        <section id="v-contact" hidden={view !== 'contact'}><Contact /></section>
      </main>
      <Footer />

      {dialog && (
        <Modal key={dialog.type} onClose={closeDialog}>
          {dialog.type === 'auth' && <AuthDialog mode={dialog.mode} after={dialog.after} />}
          {dialog.type === 'signin' && <SignInPrompt what={dialog.what} after={dialog.after} />}
          {dialog.type === 'book' && <BookingDialog d={dialog.d} />}
          {dialog.type === 'cancel' && <CancelDialog id={dialog.id} />}
          {dialog.type === 'profile' && <ProfileDialog />}
          {dialog.type === 'reading' && <ReadingDialog />}
        </Modal>
      )}
      {tourOn && <Tour />}
      <Toast />
    </>
  );
}

export default function CareBookApp() {
  return (
    <AppProvider>
      <Shell />
    </AppProvider>
  );
}
