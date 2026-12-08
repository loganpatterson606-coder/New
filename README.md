# NOVA — Cybersecurity knowledge hub

NOVA is a responsive, static cybersecurity awareness website. It is designed as an editorial knowledge hub rather than a coding course.

## Content areas
- Cybersecurity foundations and core concepts
- Security domains: identity, networks, data, applications, cloud, human factors, detection and response
- Defensive threat awareness
- Advanced and emerging security topics
- Ethical and legal grey areas, responsible-use principles
- Searchable glossary and reputable external resources

## Run locally
Open `index.html` in a modern browser, or serve the directory with any static HTTP server.

## Deploy
This project can be hosted on GitHub Pages. In the repository settings, select **Pages**, choose the `main` branch and root directory, then save.

## Privacy and country lookup
The optional country lookup is requested only after the visitor accepts. It calls ipapi.co from the browser; the provider necessarily processes the request IP to return country metadata. NOVA's code does not read or send the IP to a NOVA backend and does not persist it. The returned country name is stored only in session storage. Declining prevents the lookup and does not restrict the site. Hosting providers and third-party resources may independently process technical data; see `privacy.html`.

Review the provider's current privacy terms and your hosting configuration before production. Do not describe this as “no IP processing”: the lookup provider and host may process request IPs.

## Before public launch
- Have the privacy notice and terms reviewed for the actual operator and jurisdiction.
- Add a real contact address and data-controller details.
- Confirm the hosting provider's logging, retention and privacy settings.
- Review third-party font and geolocation-provider terms.
- Add an accessibility and browser compatibility test pass.

## Safety boundary
NOVA explains security concepts from a defensive and educational perspective. Any practical security testing must be authorised, scoped and designed to minimise harm.
