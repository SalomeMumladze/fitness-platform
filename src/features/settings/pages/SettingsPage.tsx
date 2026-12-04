import { DangerZone } from "../components/DangerZone";

const SettingsPage = () => (
  <div className="mx-auto w-full max-w-5xl space-y-6">
    <header>
      <h1 className="text-2xl font-bold text-dark-text sm:text-3xl">
        Account settings
      </h1>

      <p className="mt-1 text-sm text-light">
        Manage your account and security preferences.
      </p>
    </header>

    <DangerZone />
  </div>
);

export default SettingsPage;
