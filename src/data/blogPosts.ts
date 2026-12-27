import chocolatsFavoris from '../posts/chocolats-favoris.md?raw';
import financialRepression from '../posts/financial-repression.md?raw';
import goldwind from '../posts/goldwind-esg-strategy.md?raw';
import lenderOfLastResort from '../posts/lender-of-last-resort.md?raw';
import malmoCredits from '../posts/malmo-credits.md?raw';
import northSouthFootball from '../posts/north-south-football.md?raw';

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  /** Where the text comes from, and whether it was group work. */
  about?: string;
  /** Markdown. PostBody.tsx draws headings, paragraphs, tables and captions. */
  content: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: 'chocolats-favoris',
    title: 'Chocolats Favoris: Local Consumer Behaviour Analysis & Marketing Recommendations',
    excerpt: 'A survey of 42 people and 111 Google reviews on a Québec ice cream and chocolate brand, with four gaps and five recommendations.',
    date: 'December 9, 2026',
    about: 'Team project with four other students at Université Laval.',
    content: chocolatsFavoris,
  },
  {
    id: 'goldwind-esg-strategy',
    title: 'Goldwind ESG Strategy',
    excerpt: 'Goldwind sells wind turbines, and almost all of its own emissions come from its supply chain. This paper covers three climate risks and three recommendations.',
    date: 'November 4, 2026',
    about: 'Individual paper at Université Laval.',
    content: goldwind,
  },
  {
    id: 'malmo-credits',
    title: 'Inclusive Malmö: Malmö Credits (MC)',
    excerpt: 'The design of a city currency for Malmö: who issues it, how it keeps its value, and where it could fail.',
    date: 'June 1, 2026',
    about: 'Individual paper at Lund University, based on a currency designed in a group.',
    content: malmoCredits,
  },
  {
    id: 'financial-repression',
    title: 'Financial Repression in the Context of Financial Crises',
    excerpt: 'What financial repression is, how governments used it to reduce debt after wars and crises, and why it returns.',
    date: 'May 31, 2026',
    about: 'Final written assignment at Lund University.',
    content: financialRepression,
  },
  {
    id: 'lender-of-last-resort',
    title: 'The Lender of Last Resort: Banks, Sovereigns, and Its Limits',
    excerpt: 'Why central banks lend in a panic, how the same logic reached government bonds in the euro crisis, and what limits it.',
    date: 'May 31, 2026',
    about: 'Final written assignment at Lund University.',
    content: lenderOfLastResort,
  },
  {
    id: 'north-south-football',
    title: 'North-South Division of England Through Football Clubs',
    excerpt: 'Football commentators talk about a tough, industrial North and a wealthy, service-driven South. We compared the story with data from 1938, 1970 and 2010.',
    date: 'March 2026',
    about: 'Group paper with two other students at Lund University.',
    content: northSouthFootball,
  },
  {
    id: 'great-divergence',
    title: 'Analyzing the exact timing of the Great Divergence and comparing governance differences between Europe and Asia',
    excerpt: 'This paper explores the timing of the Great Divergence and why Asia lagged behind Europe during the same period by comparing the relationship between East and West regarding bureaucratic governance.',
    date: 'November 15, 2025',
    content: `Regarding the exact time of the Great Divergence, there are two voices in the current academic community. One believes that the Great Divergence began to appear as far back as the middle of the 11th and 12th centuries, and the other believes that the gap between the East and the West gradually widened in the 18th and 19th centuries.

I have taken the GDP per capita of the major Eastern and Western countries from 1280 to 1850, and we can see in the table that the GDP per capita of the Western countries did not have a significant gap with the Eastern countries around the 18th century.1 Meanwhile, the GDP per capita of Western countries after 1700 was two to three times that of Eastern countries. More visually, I have taken the GDP per capita (at 2011 prices) of the two most typical Eastern and Western countries, England and China, where the GDP of England was 1543 in 1700 and soared to 7594 in 1900, whereas China fell from 1543 to 972 in the same period. The Great Divergence occurred around the 18th century. In conclusion, if we look at GDP per capita and GDP indicators, we can argue that The Great Divergence happened around the 18th century.

From an external perspective, before the Great Divergence, Europe began to explore the Americas in the 15th century, discovering the Americas, colonizing and trading in the Americas, Africa, and Asia, and reclaiming new colonies. European countries often possessed more powerful weapons, plundering the local wealth violently or cooperating with local aristocrats to trade. The modern scientific and intellectual Enlightenment first appeared in Europe, namely, the Reformation and the Enlightenment; the Industrial Revolution, which began with the textile industry, dramatically increased the productivity of Europe, and the new mode of power, the internal combustion engine, changed the mode of transportation, and the colonial trade in the dispersed colonies gave Europe a broader market for its commodities, the earned high profits and strengthened Europe's economic power. For example, the Dutch established the East India Company in India, and a few bureaucratic elites controlled the country's resources and changed its production methods. A few bureaucratic elites took control of India's resources and altered India's production methods, making it produce spices, coffee, and other products for sale to Europe to earn profits. This external control made India lose its independent industrial process, making India's industry still dominated by agriculture and the processing industry, and it did not move towards industrialization, which led to the diversion of India from Europe.

And from the internal conflict to compare. Around the 18th century, a feudal society still dominated the Asian regime; take China as an example; in the 17th century, China was in the Qing dynasty, in terms of system, it was a monarchical centralized state, the center of power was in the hands of the emperor, who decided on economic, political and military affairs, while in Europe at that time, with the industrial revolution, the industrial revolution took place in Britain as an example. In Europe at that time, with the Industrial Revolution, the status of commoners and merchants was rising politically. Take Britain as an example; politically, with the Industrial Revolution, a large number of merchants rapidly accumulated wealth and formed a new bourgeoisie, which formed a parliament and different political parties to formulate new policies in line with their interests, and the power of the king was limited.

In Asia, the rulers were more concerned about whether their dominance would be undermined than about the development of science and technology, and their main aim was to consolidate feudal rule. Because of the natural geographical advantage of South Asia, suitable for agricultural growth, agriculture is still mainly an agrarian economy; family-based production can be self-sufficient because the culture of East Asia consolidates the interests of the ruling class from the outset, for example, the Chinese Confucianism, not only to confine people's thinking, not the formation of the European adventurous ideas, but also to despise the status of the merchants, and respect for the officials. This made Asia lag behind Europe not only in terms of economic productivity but also in terms of changes in the political system.`
  },
  {
    id: 'remote-control-effect',
    title: 'The Remote Control Effect: How Our Screens Quietly Influence Global Birth Rates',
    excerpt: 'the screens that tell us how life should look, what success means, and whether parenthood still fits into the picture',
    date: 'November 11, 2025',
    content: `Birth rates are declining worldwide—from Stockholm's empty daycare centers to Tokyo's quiet playgrounds, a subtle demographic shift is unfolding. While low fertility is often attributed to economic factors and life pressures, growing research points to another invisible force: the media saturating our living rooms and phone screens — a force powerful enough to reshape birth rates themselves.


## When TV Redefines Family and Fertility

Brazil's prime-time soap operas reshaped the nation's family landscape. Researchers studying the nationwide reach of Globo TV's signal discovered a striking phenomenon: birth rates declined most rapidly in regions where the channel first aired. These soap operas eschewed moralizing or political slogans, instead simply portraying a new way of life—confident urban women with careers, small families, and the freedom to pursue their dreams. This quiet cultural shift proved more potent than any government campaign, yielding remarkable results: birth rates dipped by roughly 6% after soap operas promoting modern nuclear families reached new regions.

India followed a similar pattern. As cable television expanded into rural areas, women's attitudes began to shift—they grew less inclined to favor sons and more resistant to violence. Television became a cultural mentor, showing viewers how modern urban women balanced ambition and family in new ways. The power of entertainment subtly shapes viewers' values, life aspirations, and real-world choices, ultimately influencing their reproductive decisions.


## The News Effect: When headlines change minds

It's not just entertainment that influences fertility; news coverage also subtly affects when—or whether—people have children. In Italy, economists tracked the tone of economic news alongside birth rates, uncovering a clear pattern: During periods dominated by pessimistic coverage, overall fertility declined—even among financially stable families. It wasn't their wallets that changed, but their confidence.

This phenomenon became especially pronounced during the pandemic. Nations like Italy and Spain, where the media amplified crises and uncertainty, saw sharp drops in birth rates. In contrast, countries like Sweden, with calmer reporting and higher public trust, saw only modest declines. The findings are clear: media coverage not only reports reality but shapes it. When every notification screams "crisis" or "recession," individual families begin contemplating future uncertainties, altering or delaying their reproductive choices.


## When Social Media Distorts Reality

Today's media landscape is increasingly fragmented. Beyond traditional TV and radio, mobile apps now dominate our leisure time. On TikTok and Instagram, users share videos celebrating the "child-free lifestyle" trend alongside idealized family vlogs. Each swipe presents a different narrative of happiness and adulthood. Algorithms meticulously tailor the content each of us sees. A large-scale study of short-video platforms in China, Japan, and South Korea found that comments on TikTok frequently revolve around terms like "cost," "pressure," and "freedom," emphasizing concepts such as the expenses of child-rearing and individualism. Women who use social media more frequently express weaker intentions to have children. Algorithms amplify life anxieties and future uncertainties, quietly curating each user's reality and indirectly altering individual reproductive choices.

All this adds up to this: When online narratives paint the world as fragile, unstable, or adulthood as too risky, the decision to have children may feel less like a choice and more like a gamble. Having children begins to look like an unnecessary risk, and the option to "opt out" quietly becomes the narrative for millions.



## Beyond Economics

All this research points to a profound insight: fertility is not just an economic issue, but a cultural one. The shows we binge, the headlines we scroll through, and the posts we share weave a narrative about what kind of life is worth living. In Brazil, soap operas instill a desire for small families. In Italy, disheartening news makes parenthood feel fraught with risk. In China, digital media reshapes trust and expectations. If the media can alter our fears and hopes, it is actually changing us. The question isn't whether we can afford children, but whether we can still imagine a future worth raising them in.`
  },
];
