import { holdings, mixInTwoCurrencies, together, waitingForASignal } from '../data/funds2026';
import LineChart from './LineChart';

const text = 'leading-relaxed text-gray-700 dark:text-[#E4E6EB]';
const caption = 'mt-3 text-sm leading-relaxed text-gray-500 dark:text-[#9CA3AF]';
const cell = 'border-b border-gray-200 py-3 dark:border-[#3A3F4B]';
const number = `${cell} pl-3 text-right tabular-nums`;

const sources = [
  { name: 'Avanza', url: 'https://www.avanza.se' },
  {
    name: 'Federal Reserve decision',
    url: 'https://www.federalreserve.gov/newsevents/pressreleases/monetary20261209a.htm',
  },
  {
    name: 'Federal Reserve projections',
    url: 'https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20261209.htm',
  },
  {
    name: 'US Bureau of Labor Statistics',
    url: 'https://www.bls.gov/opub/ted/2026/consumer-prices-up-3-7-percent-over-the-year-ended-november-2026.htm',
  },
  {
    name: 'FactSet',
    url: 'https://advantage.factset.com/hubfs/Website/Resources%20Section/Research%20Desk/Earnings%20Insight/EarningsInsight_121826.pdf',
  },
  { name: 'EFN', url: 'https://efn.se/kronan-forsvagas-aven-2027-tror-inte-pa-nagon-lattnad' },
  {
    name: 'ING',
    url: 'https://think.ing.com/articles/sek-outlook-2026-slower-more-predictable-appreciation/',
  },
];

function Part({ title, children }: { title: string; children: React.ReactNode }) {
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
        <h1 className="mb-4 text-4xl font-bold">My funds in 2026</h1>
        <p className={text}>
          I own three global funds. Held in the same proportions all year, they were up 21% in kronor
          by 22 December. In dollars they were up 6%, so most of the gain came from the currency.
        </p>
        <p className={caption}>This is a personal record and not investment advice.</p>

        <Part title="What I own">
          <div>
            <table className="w-full text-left text-gray-900 dark:text-[#E4E6EB]">
              <thead className="align-bottom text-sm text-gray-500 dark:text-[#9CA3AF]">
                <tr>
                  <th className={`${cell} font-normal`}>Fund</th>
                  <th className={`${number} font-normal`}>Share</th>
                  <th className={`${number} font-normal`}>Yearly fee</th>
                  <th className={`${number} font-normal`}>2026</th>
                  <th className={`${number} font-normal`}>Five years</th>
                </tr>
              </thead>
              <tbody>
                {holdings.map(fund => (
                  <tr key={fund.name}>
                    <td className={cell}>{fund.name}</td>
                    <td className={number}>{fund.share}</td>
                    <td className={number}>{fund.fee}</td>
                    <td className={number}>{fund.thisYear}</td>
                    <td className={number}>{fund.fiveYears}</td>
                  </tr>
                ))}
                <tr className="font-bold">
                  <td className="py-3">Together</td>
                  <td className="py-3 pl-3 text-right tabular-nums">{together.share}</td>
                  <td className="py-3 pl-3 text-right tabular-nums">{together.fee}</td>
                  <td className="py-3 pl-3 text-right tabular-nums">{together.thisYear}</td>
                  <td className="py-3 pl-3 text-right tabular-nums">{together.fiveYears}</td>
                </tr>
              </tbody>
            </table>
            <p className={caption}>In kronor after fees, to 22 December 2026. Source: Avanza.</p>
          </div>
          <p>
            The three move almost as one. The weekly returns of the two Nordea funds have a correlation
            of 0.996, and about 72% of each fund is American shares. Technology makes up 31% of the
            total. Apple, Nvidia and Microsoft alone are 15%.
          </p>
          <p>
            Nordea Global Enhanced uses a model to adjust the weights and costs more than three times as
            much as Index Select, so it is 30% of my money and 61% of my fees. Over five years it earned
            about four percentage points more. This year it earned nothing extra, and I have no way of
            knowing which it will be in 2027.
          </p>
        </Part>

        <Part title="Where the return came from">
          <div>
            <LineChart
              label="My three funds in 2026. In kronor they gained 21%, in dollars 6%. The two lines separate from June."
              names={['In kronor', 'In dollars']}
              rows={mixInTwoCurrencies}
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
              My mix of 60, 30 and 10%, held from the end of 2025. Source: Avanza.
            </p>
          </div>
          <p>
            The dollar went from 9.21 to 10.51 kronor this year, a rise of 14%. Most of what the funds
            own is American, so when the dollar gets dearer my account grows even if share prices stand
            still. In the autumn that hid a fall. Between August and mid-December the funds lost 11% in
            dollars, while in kronor the deepest fall of the year was 6%.
          </p>
          <p>
            The same thing can happen in reverse. With the dollar back at 9.21, I would lose about 9% in
            kronor without a single share falling.
          </p>
        </Part>

        <Part title="Why I stopped waiting">
          <p>
            In December I thought it was a bad time to buy. The market was divided, with technology
            falling while high-dividend shares were still rising. So I tested the idea on ten years of
            S&amp;P 500 prices and compared staying invested with holding shares only while the 20, 60
            and 120-day averages were all rising.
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
            Staying invested made 12.6% a year and waiting made 4.2%. Waiting did cut the deepest fall
            from 34% to 15%, but it missed all ten of the best days. It's one market over ten mostly
            good years, so I wouldn't read too much into it. Still, from January I'll buy on the same
            day every month and stop trying to pick the moment.
          </p>
        </Part>

        <Part title="What I expect from 2027">
          <p>
            I'm not counting on the dollar. At 10.50 kronor it is dearer than in 93% of the weeks since
            1996. Danske Bank and DNB Carnegie expect it to cost between 10.75 and 11 at the end of
            2027, but these forecasts can be far off. In February ING expected 8.44 for the end of this
            year. Without help from the currency, I expect a more ordinary year in kronor.
          </p>
          <p>
            The risk I watch most is interest rates. The Federal Reserve raised its rate in December to
            between 4 and 4.25%, with inflation at 3.7%, and it projects two more rises in 2027. Higher
            rates tend to hit technology first, and that is 31% of what I own.
          </p>
          <p>
            The S&amp;P 500 costs 16.9 times the profits expected over the next twelve months, below its
            five-year average of 19.7. That counts on profits growing by about 16% in 2027. If they fall
            short, shares are dearer than they look.
          </p>
          <p>I'll look at the split once a year. A fall on its own is no reason for me to sell.</p>
          <p className="text-sm text-gray-500 dark:text-[#9CA3AF]">
            Sources:{' '}
            {sources.map(({ name, url }, i) => (
              <span key={url}>
                {i > 0 && ', '}
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4 hover:text-[#60A5FA] transition-colors"
                >
                  {name}
                </a>
              </span>
            ))}
            .
          </p>
        </Part>
      </div>
    </main>
  );
}
