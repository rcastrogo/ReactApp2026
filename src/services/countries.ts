
import { createApiRequest } from "./api-resquest";
import { type WrappedFetchResponse } from "./utils";

export type Country = {
  id: number;
  cca2: string,
  name: string;
  capital: string;
  region: string;
  population: number;
  flag: string;
}

const TOKEN = 'rc_live_433947321d12438884c3639458d5f94a';

export async function getAllCountries(): Promise<WrappedFetchResponse<Country[]> | string> {
  return createApiRequest<Country[]>()
    .getFrom('https://api.restcountries.com/countries/v5?limit=100')
    .useLog('Fetching countries')
    .useToken(TOKEN)
    .useProperty('data.objects')
    .useTransform(countries => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      return countries.map((c: Record<string, any>, i) => {
        return {
          id: i + 1,
          cca2: c.codes?.alpha_2 || '', 
          name: c.names?.common || '',
          capital: c.capitals?.[0]?.name || '',
          region: c.region,
          flag: c.flag?.url_png || '',
          population: c.population,
          subregion: c.subregion,
          language: c.languages?.length > 0 ? c.languages[0].name : 'unknown',
          data: c,
        } as Country;
      });
    })
    .invoke();
}

export async function searchCountryByName(term: string): Promise<WrappedFetchResponse<Country[]> | string> {
  return createApiRequest<Country[]>()
    .getFrom(`https://api.restcountries.com/countries/v5/name?q=${term}&limit=100`)
    .useToken(TOKEN)
    .useProperty('data.objects')
    .useTransform(countries => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      return countries.map((c: Record<string, any>, i) => {
        return {
          id: i + 1,
          cca2: c.codes?.alpha_2 || '', 
          name: c.names?.common || '',
          capital: c.capitals?.[0]?.name || '',
          region: c.region,
          flag: c.flag?.url_png || '',
          population: c.population,
          subregion: c.subregion,
          language: c.languages?.length > 0 ? c.languages[0].name : 'unknown',
          data: c,
        } as Country;
      });
    })
    .invoke();
};