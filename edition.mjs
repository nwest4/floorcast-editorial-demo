const tokenURL = 'https://fobo.fun';
export function completeEdition(selected, market, launchFeed, now = Date.now()) {
 // Editorial coverage is restricted to measured FOBO changes and aggregate launchpad statistics.
 // Raw announcement excerpts can promote third-party projects, even from official accounts.
 const stories=selected.filter(story=>['floor','market','holders'].includes(story.kind));
 if(launchFeed&&stories.length<3){
  const recent=launchFeed.launches.filter(x=>now-Date.parse(x.launchedAt)<=86400000&&Date.parse(x.launchedAt)<=now);
  const body=`${recent.length} launches from the last 24 hours in the latest-launch sample.`;
  stories.push({id:'launch-roundup:'+launchFeed.collectedAt,kind:'roundup',score:40,title:'Around the FOBO launchpad',body,narration:`Across the launchpad, ${recent.length} tokens in the latest ${launchFeed.launches.length} returned launches were created within the past twenty-four hours.${launchFeed.capped?' This feed is capped at one hundred entries, so that is a sample count, not necessarily the full daily total.':''} This is launchpad-wide activity; individual projects are not being featured.`,sources:[{label:'FOBO MCP · recent launches, collected '+launchFeed.collectedAt,url:'https://mcp.fobo.fun'},{label:'FOBO launchpad',url:'https://fobo.fun'}]});
 }
 if(market&&stories.length<2){
  const money=(n)=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0}).format(n);
  stories.push({id:'market-roundup:'+market.collectedAt,kind:'roundup',score:30,title:'FOBO market check',body:`${money(market.marketCapUsd)} fully diluted valuation · ${market.holders} holder addresses`,narration:`At this source check, FOBO's fully diluted valuation is approximately ${money(market.marketCapUsd)}, with ${market.holders} holder addresses. The reported dollar floor valuation is approximately ${money(market.floorMarketCapUsd)}. This is a current snapshot, not a claim of a new milestone. Holder addresses do not equal individual people, and floor valuation is not reserve cash.`,sources:[{label:'FOBO token · collected '+market.collectedAt,url:tokenURL}]});
 }
 if(!stories.length)stories.push({id:'source-status:'+new Date(now).toISOString(),kind:'service',score:0,title:'The newsroom source check',body:'A short edition while current market data is unavailable.',narration:'This is a short newsroom service update. We could not verify current launchpad developments for this edition, so there are no fresh market figures or launch claims in this report. We will check the sources again for the next briefing. In the meantime, remember that market cap and trading volume measure different things: market cap is price multiplied by supply, while volume measures the value traded over a stated period.',sources:[{label:'FOBO · source to check directly',url:'https://fobo.fun'}]});
 return stories.slice(0,3);
}
