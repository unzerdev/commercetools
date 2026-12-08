/**
 * The BASKET surface: the base method plus the purchase's figures, for every method that asks the vendor a
 * question before it can be paid with - the Paylater family.
 *
 * The instalment surface fetches a PLAN LIST on mount - rates, terms, the total with interest - and the invoice
 * and direct-debit surfaces fetch the credit agreement draft (SECCI) the shopper must be able to download. Both
 * fetches are refused without the amount and the currency, and priced per market, which is why the country
 * travels too. Every other surface is paid from what the element already holds, which is why the figures go here
 * and not into the base.
 *
 * The push is made once the element is in the document, and only for these methods: every other surface would
 * ignore the figures, and the vendor's setter is optional on the element. The vendor keeps the figures in one
 * store for the whole page, so EACH surface pushes its own rather than relying on one an earlier surface left.
 */
import { UnzerBaseMethodComponent } from '../base-method';
import type { UnzerPaymentElement } from '../elements';

/**
 * A minor-unit amount in the MAJOR units the vendor's `setBasketData` takes - the purchase total, as the plan
 * list and the credit agreement draft are priced against it.
 *
 * `toFixed` before `Number` so the division's float tail never travels: a JPY cart (`fractionDigits: 0`) stays
 * an integer, a BHD one keeps its three decimals, and `1999 / 100` is `19.99` rather than `19.989999999999998`.
 */
export function toMajorUnits(minorUnits: number, fractionDigits: number): number {
  return Number((minorUnits / 10 ** fractionDigits).toFixed(fractionDigits));
}

export class UnzerBasketMethodComponent extends UnzerBaseMethodComponent {
  /**
   * The amount is the cart total WITHOUT the method surcharge: the server computes what is charged, and
   * the config carries the bare cart figure on purpose. A config with no currency or no amount pushes nothing -
   * the surface then asks for what it can, and the shopper sees the vendor's own message rather than terms
   * priced against a zero. The COUNTRY belongs to the question, not to the display, and is omitted when the
   * cart names none rather than invented.
   */
  protected override configureSurface(paymentEl: UnzerPaymentElement): void {
    if (!this.config.currency || this.config.amount <= 0) {
      return;
    }
    this.pushToElement(paymentEl.setBasketData, paymentEl, {
      amount: toMajorUnits(this.config.amount, this.config.fractionDigits),
      currencyType: this.config.currency,
      ...(this.config.country ? { country: this.config.country } : {}),
    });
  }
}
