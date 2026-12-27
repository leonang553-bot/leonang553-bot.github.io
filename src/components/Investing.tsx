import { funds, fundInTwoCurrencies, recovery, waitingForASignal } from '../data/investingNotes';
import LineChart from './LineChart';
import TradeCalculator from './TradeCalculator';

const text = 'leading-relaxed text-gray-700 dark:text-[#E4E6EB]';
const caption = 'mt-3 text-sm leading-relaxed text-gray-500 dark:text-[#9CA3AF]';
const cell = 'border-b border-gray-200 py-3 dark:border-[#3A3F4B]';

function Note({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-16">
      <h2 className="mb-4 text-2xl font-bold">{title}</h2>
      <div className={`space-y-5 ${text}`}>{children}</div>
    </section>
  );
}

const percent = (digits: number) => (value: number) =>
  `${value > 0 ? '+' : value < 0 ? '−' : ''}${Math.abs(value).toFixed(digits)}%`;

export default function Investing() {
  return (
    <main className="pt-28 pb-20 px-6">
      <div className="max-w-3xl mx-auto">
        <h1 className="mb-4 text-4xl font-bold">Investing notes</h1>
        <p className={text}>
          In December 2026 I worked through an online investing course and tried its rules on real
          prices. These are a few excerpts from my notes. They are for study and are not investment
          advice.
        </p>

        <Note title="Four funds, almost the same basket">
          <p>
            I compared four funds sold in Sweden. Three of them are global, but American shares make
            up more than 70% of each, and the two Nordea global funds move together almost perfectly.
            The correlation of their weekly returns is 0.996, so owning both adds a second fee and
            very little diversification.
          </p>
          <div>
            <table className="w-full text-left text-gray-900 dark:text-[#E4E6EB]">
              <thead className="text-sm text-gray-500 dark:text-[#9CA3AF]">
                <tr>
                  <th className={`${cell} font-normal`}>Fund</th>
                  <th className={`${cell} pl-3 text-right font-normal`}>Yearly fee</th>
                  <th className={`${cell} pl-3 text-right font-normal`}>US shares</th>
                  <th className={`${cell} pl-3 text-right font-normal`}>Five years</th>
                </tr>
              </thead>
              <tbody>
                {funds.map(fund => (
                  <tr key={fund.name}>
                    <td className={cell}>{fund.name}</td>
                    <td className={`${cell} pl-3 text-right tabular-nums`}>{fund.fee}</td>
                    <td className={`${cell} pl-3 text-right tabular-nums`}>{fund.us}</td>
                    <td className={`${cell} pl-3 text-right tabular-nums`}>{fund.fiveYears}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className={caption}>
              Returns in kronor after fees, to 17 December 2026. Source: Avanza.
            </p>
          </div>
          <p>
            The most expensive fund did slightly better over these five years. Nobody could know that
            beforehand, while the fee is certain. At 7% growth a year, 100,000 kronor becomes about
            720,000 after 30 years with a fee of 0.2%, and about 500,000 with a fee of 1.5%.
          </p>
        </Note>

        <Note title="The same fund in kronor and in dollars">
          <p>
            By 22 December 2026 one global share fund was up 21% for the year in kronor. In dollars it
            was up 6%. The difference is the exchange rate, because the dollar had risen about 14%
            against the krona.
          </p>
          <div>
            <LineChart
              label="A global share fund in 2026. In kronor it gained 21%, in dollars 6%. The two lines separate from June."
              names={['In kronor', 'In dollars']}
              rows={fundInTwoCurrencies}
              yTicks={[-10, 0, 10, 20, 30]}
              xTicks={[
                { date: '2026-01-15', label: 'Jan' },
                { date: '2026-04-15', label: 'Apr' },
                { date: '2026-07-15', label: 'Jul' },
                { date: '2026-10-15', label: 'Oct' },
              ]}
              format={percent(0)}
              formatExact={percent(1)}
            />
            <p className={caption}>
              Change since the end of 2025. Vanguard FTSE All-World ETF. Source: Avanza.
            </p>
          </div>
          <p>
            If that move reverses, part of the gain goes with it, even if no share price falls. A
            return in kronor is really two returns, one from the shares and one from the currency.
          </p>
        </Note>

        <Note title="What moved the yuan against the krona">
          <p>
            At the start of 2026 one yuan bought 1.32 kronor. On 18 December it bought 1.57, a rise of
            19%. The rate can be split into two dollar rates, which shows where the move came from.
            Most of it was the krona's fall against the dollar.
          </p>
          <div>
            <table className="w-full max-w-md text-left text-gray-900 dark:text-[#E4E6EB]">
              <tbody>
                <tr>
                  <td className="py-2">Dollar against krona</td>
                  <td className="py-2 text-right tabular-nums">+14.5%</td>
                </tr>
                <tr>
                  <td className="py-2">Yuan against dollar</td>
                  <td className="py-2 text-right tabular-nums">+4.3%</td>
                </tr>
                <tr className="border-t border-gray-400 font-bold dark:border-[#6B7280]">
                  <td className="py-2">Yuan against krona</td>
                  <td className="py-2 text-right tabular-nums">+19.3%</td>
                </tr>
              </tbody>
            </table>
            <p className={caption}>
              The two moves multiply: 1.145 × 1.043 = 1.193. From 31 December 2025 to 18 December
              2026. Source: Avanza.
            </p>
          </div>
          <p>
            For money that will be spent in Sweden, this is the rate that matters. For money going into
            a global share fund, the krona cancels out, because a weak krona makes the fund dearer by
            the same amount. What counts then is the yuan against the currencies inside the fund, which
            are mostly dollars.
          </p>
          <p>
            Spreading an exchange over several months does not get a better rate on average. Over the
            past five years, six equal monthly parts beat a single exchange 52% of the time, and the
            median difference was 0.1%.
          </p>
        </Note>

        <Note title="What waiting for a clear signal would have cost">
          <p>
            It feels safer to buy when the short, medium and long trends all point up. My notes test
            that on ten years of S&amp;P 500 prices, using 20, 60 and 120-day averages. The three
            disagreed about a third of the time.
          </p>
          <div>
            <LineChart
              label="100 invested in the S&P 500 in December 2016. Staying invested gave 327 by December 2026. Holding only while all three averages were rising gave 151."
              names={['Stayed invested', 'Waited for all three']}
              rows={waitingForASignal}
              yTicks={[0, 100, 200, 300, 400]}
              xTicks={[
                { date: '2018-01-01', label: '2018' },
                { date: '2020-01-01', label: '2020' },
                { date: '2022-01-01', label: '2022' },
                { date: '2024-01-01', label: '2024' },
                { date: '2026-01-01', label: '2026' },
              ]}
              format={value => value.toFixed(0)}
            />
            <p className={caption}>
              100 invested on 20 December 2016, to 24 December 2026. S&amp;P 500 ETF, without dividends,
              fees or tax. Source: Avanza.
            </p>
          </div>
          <p>
            Staying invested made 12.6% a year, and waiting made 4.2%. Waiting did reduce the deepest
            fall from 34% to 15%. It also missed all ten of the best days, which came while the
            averages still disagreed or pointed down.
          </p>
          <p>
            Checking the averages once a week gave between 1.9% and 5.6% a year, depending on the
            weekday. This is one market and one simple rule, so it says little about other ways of
            choosing a moment.
          </p>
        </Note>

        <Note title="Four numbers before a trade">
          <p>
            For a short-term trade, the course asks for four numbers in writing before buying: the
            price to get in, the price that proves the idea wrong, the target, and the most you can
            afford to lose. They show whether the trade is worth it and how many shares to buy.
          </p>
          <TradeCalculator />
          <p>
            The course skips anything below three to one. In December I put an idea for a memory-chip
            share through this: buy at 795 dollars, aim for 880, sell after a 10% fall. That risks
            about 80 dollars to make 85, so I left it alone. The selling price is no guarantee either,
            because a share can open far below it after bad news overnight.
          </p>
        </Note>

        <Note title="Losses are harder to repair than they look">
          <p>
            After a loss of 10%, a gain of 11% gets you back to where you started. After a loss of 50%
            it takes 100%.
          </p>
          <table className="w-full text-left text-gray-900 dark:text-[#E4E6EB]">
            <thead className="text-sm text-gray-500 dark:text-[#9CA3AF]">
              <tr>
                <th className="pb-2 pr-4 font-normal">Loss</th>
                <th className="w-full pb-2 font-normal">Gain needed to get back</th>
              </tr>
            </thead>
            <tbody>
              {recovery.map(([loss, gain]) => (
                <tr key={loss}>
                  <td className="py-1.5 pr-4 text-right tabular-nums">{loss}%</td>
                  <td className="py-1.5">
                    <div className="flex items-center gap-2 pr-14">
                      <div
                        className="h-5 rounded-r bg-[#2563EB] dark:bg-[#60A5FA]"
                        style={{ width: `${gain / 4}%` }}
                      />
                      <span className="tabular-nums">{gain}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p>
            That is why I stay away from borrowing to buy shares. With ten times leverage, a fall of
            10% leaves nothing, and a recovery the next day comes too late.
          </p>
        </Note>
      </div>
    </main>
  );
}
