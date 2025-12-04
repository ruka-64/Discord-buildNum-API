import { Hono } from 'hono';

const app = new Hono();

const getBuildNumber = async (js: string) => {
  const res = await fetch(`https://discord.com/assets/${js}`);
  if (!res.ok) {
    return '';
  }
  const body = (await res.text()).replace(/ /g, '');
  if (!body.includes('buildNumber:"')) {
    return '';
  }
  const buildNumber = body.split('buildNumber:"')[1].split('"')[0];
  return buildNumber;
};

app.get('/', (c) => {
  return c.text('Hono!');
});

app.get('/buildnumber', async (c) => {
  const res = await fetch('https://discord.com/login');
  if (!res.ok) {
    return c.json({
      success: false,
      message: `Failed to request. Status is ${res.status}`,
    });
  }
  const body = await res.text();
  const jsFileRegex =
    /<script defer src="\/assets\/([a-zA-Z0-9]+\.)?([a-zA-Z0-9]+)\.js/g;
  const jsFiles: string[] = [...body.matchAll(jsFileRegex)].map(
    (match) => match[0]
  );
  const buildNumbers = await Promise.all(
    jsFiles.map((jsFile) => {
      const jsFileParsed = jsFile.split('assets/')[1];
      return getBuildNumber(jsFileParsed);
    })
  );

  const buildNumber = buildNumbers.find((num) => num) || '';
  return c.json({
    success: true,
    message: 'OK',
    buildNumber,
  });
});

Deno.serve(app.fetch);
