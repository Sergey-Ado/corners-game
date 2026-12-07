import { GameInputData } from '@repo/shared/game';

const mockGames: GameInputData[] = [
  {
    owner: {
      id: '9eb7d982-2d3d-40e9-a54e-1b0d90091e2c',
      username: 'User1',
    },
    guest: {
      id: 'bf31820c-f92c-469b-88b6-19874f7cafb4',
      username: 'User2',
    },
  },
  {
    owner: {
      id: 'bf31820c-f92c-469b-88b6-19874f7cafb4',
      username: 'User2',
    },
    guest: {
      id: '9eb7d982-2d3d-40e9-a54e-1b0d90091e2c',
      username: 'User1',
    },
  },
];

export default mockGames;
