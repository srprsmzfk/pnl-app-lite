import {AfterViewInit, Component, ElementRef, OnInit, ViewChild} from '@angular/core';
import {FormControl, FormGroup} from '@angular/forms';
import {SellEnum} from '../../enums/sell.enum';
import {BackgroundEnum} from '../../enums/background.enum';
import {Subject, takeUntil, tap} from 'rxjs';
import {Card8KeyEnum} from '../../enums/card8-key.enum';
import {TradeType} from '../../enums/trade-type.enum';
import {CARD8_CONFIG_BLACK} from '../../constants/card8black.config';
import {ColorEnum} from '../../enums/color.enum';
import {MexcOpenTradesCanvasService} from '../../services/mexc-open-trades.canvas.service';
import {CARD8_CONFIG_WHITE} from "../../constants/card8white.config";

@Component({
  selector: 'app-mexc-open-trades',
  templateUrl: './mexc-open-trades.component.html',
  styleUrls: ['./mexc-open-trades.component.scss']
})
export class MexcOpenTradesComponent implements OnInit, AfterViewInit {
  @ViewChild('mirror') imgRef: ElementRef;

  canvas: HTMLCanvasElement;
  backgrounds = {
    [ColorEnum.White]: [BackgroundEnum.MexcOpenTradeWhite, BackgroundEnum.MexcOpenTradeWhiteExpand],
    [ColorEnum.Black]: [BackgroundEnum.MexcOpenTradeBlack, BackgroundEnum.MexcOpenTradeBlackExpand],
  }
  form = new FormGroup({
    [Card8KeyEnum.Background]: new FormControl(ColorEnum.White),
    [Card8KeyEnum.Share]: new FormControl(false),
    [Card8KeyEnum.Sell]: new FormControl(SellEnum.Short),
    [Card8KeyEnum.Coin]: new FormControl(''),
    [Card8KeyEnum.Type]: new FormControl(TradeType.Cross),
    [Card8KeyEnum.Factor]: new FormControl(''),
    [Card8KeyEnum.Pnl]: new FormControl(''),
    [Card8KeyEnum.Size]: new FormControl(''),
    [Card8KeyEnum.Margin]: new FormControl(''),
    [Card8KeyEnum.MarginRatio]: new FormControl(''),
    [Card8KeyEnum.AvgPrice]: new FormControl(''),
    [Card8KeyEnum.FairPrice]: new FormControl(''),
    [Card8KeyEnum.LiquidPrice]: new FormControl(''),
    [Card8KeyEnum.RealizePnl]: new FormControl(''),
    [Card8KeyEnum.Saved]: new FormControl(''),
  })
  config = CARD8_CONFIG_WHITE;
  imgSrc: any = this.backgrounds[ColorEnum.White][0];
  keys = Card8KeyEnum;
  sell = SellEnum;
  tradeType = TradeType;
  color = ColorEnum;
  background: ColorEnum = ColorEnum.White;
  Color = ColorEnum;

  private canvasBackgroundImg = new Image();
  private destroy$ = new Subject<void>();
  private shareIcon = new Image();
  private shareIcons = [];
  private grayShareIcon = new Image();
  private arrowIcon = new Image();
  private infoIcon = new Image();
  private infoIconLight = new Image();

  constructor(
    private canvasService: MexcOpenTradesCanvasService
  ) {
    this.grayShareIcon.src = `assets/icons/mexc-share-icon.svg`;
    this.arrowIcon.src = `assets/icons/right-arrow.svg`;
    this.infoIcon.src = `assets/icons/info-circle.svg`;
    this.infoIconLight.src = `assets/icons/info-circle-light.svg`;
    this.shareIcon = this.grayShareIcon;
    for (let i = 1; i < 6; i++) {
      let img = new Image();
      img.src = `assets/icons/mexc-share-icon${i}.svg`;
      this.shareIcons.push(img);
    }
  }

  ngOnInit(): void {
    this.canvasBackgroundImg.onload = () => {
      this.canvas.width = this.canvasBackgroundImg.width;
      this.canvas.height = this.canvasBackgroundImg.height;
      this.resetBackground();
      this.drawForm();
      this.setImg();
    };
    this.form.get(Card8KeyEnum.Share).valueChanges.subscribe(v => {
      if (v) {
        this.shareIcon = this.shareIcons[Math.floor(Math.random() * 4)];
      } else {
        this.shareIcon = this.grayShareIcon;
      }
    });
    this.form.valueChanges
      .pipe(
        takeUntil(this.destroy$),
        tap(form => {
          this.background = this.form.value[Card8KeyEnum.Background];
          this.config = this.form.value[Card8KeyEnum.Background] === ColorEnum.White ? CARD8_CONFIG_WHITE : CARD8_CONFIG_BLACK;
          this.canvasBackgroundImg.src = this.backgrounds[this.form.value[Card8KeyEnum.Background]][+(!!this.form.value[Card8KeyEnum.RealizePnl])];
        })
      )
      .subscribe(() => {
        this.resetBackground();
        this.drawForm();
        this.setImg();
      });
  }

  ngAfterViewInit(): void {
    this.canvas = document.createElement('canvas');
    this.canvasService.initContext(this.canvas);
    this.canvasBackgroundImg.src = this.backgrounds[ColorEnum.White][0];
  }

  ngOnDestroy(): void {
    this.destroy$.complete();
  }

  private resetBackground(): void {
    this.canvasService.drawImage(this.canvasBackgroundImg, 0, 0);
  }

  private setImg(): void {
    this.imgSrc = this.canvas.toDataURL('image/png');
  }

  private drawForm(): void {
    let form = this.form.value;

    this.canvasService.drawMexcOpenTradesLine(
      form[Card8KeyEnum.Sell] === SellEnum.Short ? 'S' : 'B',
      form[Card8KeyEnum.Sell] === SellEnum.Short ? ColorEnum.Red : '#0aa869',
      `${form[Card8KeyEnum.Coin].toUpperCase()} `,
      'Бессрочный',
      this.config,
    );
    this.canvasService.drawTextBox(this.config[Card8KeyEnum.TypeBox], `${form[Card8KeyEnum.Type] === TradeType.Cross ? 'Кросс' : 'Изолированный'} ${form[Card8KeyEnum.Factor]}X`, this.config[Card8KeyEnum.Type], this.arrowIcon, 125, 25, 25)


    this.canvasService.drawNumber(form[Card8KeyEnum.Pnl], this.config[Card8KeyEnum.Pnl]);
    this.canvasService.drawImage(this.shareIcon, 1175, 25, 55, 55);
    // this.canvasService.drawText(`${form[Card8KeyEnum.Lang] === CardLanguage.En ? 'Size' : 'Позиция'}(${form[Card8KeyEnum.Coin].toUpperCase().split(' ')[0]})`, this.config[Card8KeyEnum.SizeTitle]);
    this.canvasService.drawText(form[Card8KeyEnum.Size], this.config[Card8KeyEnum.Size]);
    this.canvasService.drawText(form[Card8KeyEnum.Margin], this.config[Card8KeyEnum.Margin]);
    this.canvasService.drawText(`${form[Card8KeyEnum.MarginRatio]}%`, this.config[Card8KeyEnum.MarginRatio]);
    this.canvasService.drawText(form[Card8KeyEnum.AvgPrice], this.config[Card8KeyEnum.AvgPrice]);
    this.canvasService.drawText(form[Card8KeyEnum.FairPrice], this.config[Card8KeyEnum.FairPrice]);
    this.canvasService.drawText(form[Card8KeyEnum.LiquidPrice], this.config[Card8KeyEnum.LiquidPrice]);
    if (form[Card8KeyEnum.RealizePnl]) {
      this.canvasService.drawTextBoxLine(
        form[Card8KeyEnum.RealizePnl],
        this.config[Card8KeyEnum.RealizePnl],
        this.config[Card8KeyEnum.SavedBox],
        `Сэкономлено ${form[Card8KeyEnum.Saved]} USDT`,
        this.config[Card8KeyEnum.Saved],
        this.background === ColorEnum.White ? this.infoIconLight : this.infoIcon,
        535,
        30,
        30
      );
    }
  }
}
