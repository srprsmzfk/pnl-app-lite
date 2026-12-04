import { Injectable } from '@angular/core';
import { CanvasService } from './canvas.service';
import { TextInterface } from '../interfaces/text.interface';
import { Card8KeyEnum } from '../enums/card8-key.enum';
import { ColorEnum } from '../enums/color.enum';

@Injectable({
  providedIn: 'root'
})
export class MexcOpenTradesCanvasService extends CanvasService {
  drawMexcOpenTradesLine(
    sell: string,
    sellBoxColor: ColorEnum | string,
    coin: string,
    perpetual: string,
    config: Record<string, TextInterface>,
  ) {
    this.drawRect(
      config[Card8KeyEnum.SellBox].x,
      config[Card8KeyEnum.SellBox].y,
      50,
      50,
      sellBoxColor);
    this.drawText(sell, config[Card8KeyEnum.Sell]);
    let caret = {
      x: config[Card8KeyEnum.Coin].x,
      y: config[Card8KeyEnum.Coin].y
    }
    this.drawText(coin, config[Card8KeyEnum.Coin]);
    caret.x += this.measureText(coin);
    this.drawText(perpetual, {...config[Card8KeyEnum.Perpetual], x: caret.x});
  }

  drawTextBox(boxConfig: TextInterface, text: string, textConfig: TextInterface, icon: CanvasImageSource, iconY: number, iconScaleX: number, iconScaleY: number) {
    let boxColor = boxConfig.color;
    let padding = 15
    if (textConfig.font) {
      this.context.font = `${textConfig.weight} ${textConfig.size} ${textConfig.font}`;
    }
    const iconX = boxConfig.x + this.measureText(text) + padding * 2;
    const boxWidth = this.measureText(text) + iconScaleX + padding * 3;
    this.drawRoundedRect(this.context, boxConfig.x, boxConfig.y, boxWidth, boxConfig.size, 10, boxColor);
    this.drawText(text, {...textConfig, x: boxConfig.x + padding});
    this.drawImage(icon, iconX, iconY, iconScaleX, iconScaleY);
  }

  drawTextBoxLine(text1: string, textConfig1: TextInterface, boxConfig: TextInterface, text2: string, textConfig2: TextInterface, icon: CanvasImageSource, iconY: number, iconScaleX: number, iconScaleY: number) {
    let padding = 15
    if (textConfig1.font) {
      this.context.font = `${textConfig1.weight} ${textConfig1.size} ${textConfig1.font}`;
    }
    let carretX = textConfig1.x + this.measureText(text1) + padding;
    this.drawText(text1, textConfig1);
    boxConfig = {...boxConfig, x: carretX};
    this.drawTextBox(boxConfig, text2, textConfig2, icon, iconY, iconScaleX, iconScaleY);
  }

   private drawRoundedRect(ctx, x, y, width, height, radius, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + width, y, x + width, y + height, radius);
    ctx.arcTo(x + width, y + height, x, y + height, radius);
    ctx.arcTo(x, y + height, x, y, radius);
    ctx.arcTo(x, y, x + width, y, radius);
    ctx.closePath();
    ctx.fill();
  }
}
