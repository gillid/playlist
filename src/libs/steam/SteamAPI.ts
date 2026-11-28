import type {
  GetGameDetails,
  GetPlayerSummaries,
  GetFriendList,
  StoreSearch,
} from './APIResponseTypes';

const GAME_DETAILS_REVALIDATE_SECONDS = 60 * 60 * 24;

export class SteamAPI {
  private readonly apiKey: string;

  constructor(options: { apiKey: string; test?: boolean }) {
    this.apiKey = options.apiKey;
  }

  private getApiUrl(path: string, params: Record<string, string>): string {
    const url = new URL('https://api.steampowered.com');
    url.pathname = path;
    url.search = new URLSearchParams({
      key: this.apiKey,
      ...params,
    }).toString();

    return url.toString();
  }

  private getStoreUrl(path: string, params: Record<string, string>): string {
    const url = new URL('https://store.steampowered.com');
    url.pathname = path;
    url.search = new URLSearchParams(params).toString();

    return url.toString();
  }

  /**
   * API docs - https://partner.steamgames.com/doc/webapi/ISteamUser#GetPlayerSummaries
   */
  public async getPlayerSummaries(steamids: string) {
    const url = this.getApiUrl('ISteamUser/GetPlayerSummaries/v2/', {
      steamids,
    });

    const response = await fetch(url);
    const data: GetPlayerSummaries = await response.json();

    return data.response.players;
  }

  /**
   * API docs - https://partner.steamgames.com/doc/webapi/ISteamUser#GetFriendList
   */
  public async getFriendList(steamid: string) {
    const url = this.getApiUrl('ISteamUser/GetFriendList/v0001/', {
      steamid,
      relationship: 'friend',
    });

    const response = await fetch(url);
    const data: GetFriendList = await response.json();

    return data.friendslist.friends;
  }

  public async getGameDetails(appid: string) {
    const url = this.getStoreUrl('/api/appdetails', {
      appids: appid,
    });

    const response = await fetch(url, {
      next: { revalidate: GAME_DETAILS_REVALIDATE_SECONDS },
    });

    // Next only caches OK responses, so a rate-limit error is retried on the next render
    if (!response.ok) {
      return undefined;
    }

    const data: GetGameDetails = await response.json();

    if (data && data[appid] && data[appid].success) {
      return {
        name: data[appid].data.name,
        image: data[appid].data.capsule_imagev5,
      };
    }

    return undefined;
  }

  /**
   * Search Steam Store by game name
   * API: https://store.steampowered.com/api/storesearch/
   */
  public async storeSearch(term: string, cc: string = 'US') {
    const url = this.getStoreUrl('/api/storesearch/', {
      term,
      cc,
    });

    const response = await fetch(url);
    const data: StoreSearch = await response.json();

    return data;
  }
}
