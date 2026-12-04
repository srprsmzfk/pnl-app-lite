import { TextInterface } from '../interfaces/text.interface';
import { FontEnum } from '../enums/font.enum';
import { ColorEnum } from '../enums/color.enum';
import { Card8KeyEnum } from '../enums/card8-key.enum';

export const CARD8_CONFIG_WHITE: Record<string, TextInterface> = {
  [Card8KeyEnum.SellBox]: {
    x: 49,
    y: 28,
  },
  [Card8KeyEnum.Sell]: {
    x: 62,
    y: 66,
    font: FontEnum.Mexc,
    color: ColorEnum.White,
    size: '35px',
    weight: 500
  },
  [Card8KeyEnum.Coin]: {
    x: 115,
    y: 72,
    font: FontEnum.Mexc,
    size: '50px',
    color: ColorEnum.Black,
    weight: 700
  },
  [Card8KeyEnum.Perpetual]: {
    x: 115,
    y: 72,
    font: FontEnum.Mexc,
    size: '40px',
    color: ColorEnum.Black,
    weight: 500
  },
  [Card8KeyEnum.Type]: {
    x: 64,
    y: 150,
    font: FontEnum.Mexc,
    size: '38px',
    color: ColorEnum.Black,
    weight: 500
  },
  [Card8KeyEnum.TypeBox]: {
    x: 50,
    y: 108,
    font: FontEnum.Mexc,
    size: 60,
    color: "#ebedf0",
    weight: 400
  },
  [Card8KeyEnum.Factor]: {
    x: 115,
    y: 96,
    font: FontEnum.Mexc,
    size: '30px',
    color: ColorEnum.LightGreyOpenTrades,
    weight: 500
  },
  [Card8KeyEnum.Pnl]: {
    x: -50,
    y: 230,
    font: FontEnum.Mexc,
    size: '50px',
    color: ColorEnum.Green,
    weight: 500
  },
  [Card8KeyEnum.Size]: {
    x: 48,
    y: 365,
    font: FontEnum.Mexc,
    size: '45px',
    color: ColorEnum.Black,
    weight: 500
  },
  [Card8KeyEnum.Margin]: {
    x: 455,
    y: 365,
    font: FontEnum.Mexc,
    size: '45px',
    color: ColorEnum.Black,
    weight: 500,
  },
  [Card8KeyEnum.MarginRatio]: {
    x: -50,
    y: 365,
    font: FontEnum.Mexc,
    size: '45px',
    weight: 500,
    color: ColorEnum.Black,
  },
  [Card8KeyEnum.AvgPrice]: {
    x: 48,
    y: 490,
    font: FontEnum.Mexc,
    size: '45px',
    color: ColorEnum.Black,
    weight: 500
  },
  [Card8KeyEnum.FairPrice]: {
    x: 455,
    y: 490,
    font: FontEnum.Mexc,
    size: '45px',
    color: ColorEnum.Black,
    weight: 500
  },
  [Card8KeyEnum.LiquidPrice]: {
    x: -50,
    y: 490,
    font: FontEnum.Mexc,
    color: ColorEnum.Black,
    size: '45px',
    weight: 500
  },
  [Card8KeyEnum.RealizePnl]: {
    x: 467,
    y: 565,
    font: FontEnum.Mexc,
    color: ColorEnum.Black,
    size: '45px',
    weight: 500
  },
  [Card8KeyEnum.Saved]: {
    x: 635,
    y: 561,
    font: FontEnum.Mexc,
    color: "#1d6aff",
    size: '30px',
    weight: 500
  },
  [Card8KeyEnum.SavedBox]: {
    x: 621,
    y: 526,
    font: FontEnum.Plex,
    color: "#e5eefe",
    size: 47,
    weight: 200
  },
}
