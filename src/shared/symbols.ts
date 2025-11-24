export interface ISymbol {
  id: string;
  link: string;
}

export const symbols: ISymbol[] = [
  { id: 'win', link: new URL('/src/assets/images/symbols/wild_win.png', import.meta.url).href },
  { id: 'hv1', link: new URL('/src/assets/images/symbols/hv1_red.png', import.meta.url).href },
  { id: 'hv2', link: new URL('/src/assets/images/symbols/hv2_green.png', import.meta.url).href },
  { id: 'hv3', link: new URL('/src/assets/images/symbols/hv3_purple.png', import.meta.url).href },
  { id: 'hv4', link: new URL('/src/assets/images/symbols/hv4_blue.png', import.meta.url).href },
  { id: 'lv1', link: new URL('/src/assets/images/symbols/lv1_orange.png', import.meta.url).href },
  { id: 'lv2', link: new URL('/src/assets/images/symbols/lv2_purple.png', import.meta.url).href },
  { id: 'lv3', link: new URL('/src/assets/images/symbols/lv3_yellow.png', import.meta.url).href },
  { id: 'lv4', link: new URL('/src/assets/images/symbols/lv4_green.png', import.meta.url).href },
  { id: 'lv5', link: new URL('/src/assets/images/symbols/lv5_blue.png', import.meta.url).href },
]
