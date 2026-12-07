import Header from '@components/header/Header';
import clsx from 'clsx';
import { Outlet, useLocation } from 'react-router';
import SettingsModal from '@components/settingsModal/SettingsModal';
import { useSelector } from 'react-redux';
import { RootState } from './store/store';
import { Toaster } from 'sonner';
import { Pages } from '@/types/general.types';

export default function App() {
  const isGamePage = useLocation().pathname === `/${Pages.GAME}`;
  const isShowSetting = useSelector(
    (state: RootState) => state.general.isShowSettings
  );

  return (
    <div
      className={clsx(
        isGamePage ? 'h-dvh overflow-hidden' : 'min-h-screen',
        'flex flex-col items-stretch',
        'bg-[url(/images/background-light.png)] dark:bg-[url(/images/background-dark.png)] bg-no-repeat bg-fixed bg-cover',
        'pt-2 pb-2',
        'font-rub select-none text-text-light dark:text-text-dark'
      )}
      role="app-div">
      <div
        className={clsx(
          'ml-auto mr-auto w-full max-w-7xl pl-2 pr-2 grow',
          isGamePage && 'min-h-0',
          'flex flex-col gap-2'
        )}>
        <Header />
        <Outlet />
        <Toaster position="top-center" richColors duration={2000} />
        {isShowSetting && <SettingsModal />}
      </div>
    </div>
  );
}
