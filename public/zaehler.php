<?php
/*
 * Anonymous counter: adds one to a few sums and stores nothing about the
 * visitor, no IP, no User-Agent, no time, no identifier (see /datenschutz/).
 *
 *   per day    how often each event happened
 *   per month  the same event by phone/computer, by wording of the box, by car
 *              and by labelled link. Each on its own, never combined.
 *
 * The files live next to the web root, not in it: nobody can fetch them, and
 * they survive a deploy into a new folder. Download them in lima-city's
 * Dateimanager (stromstrecke-zaehler/2026-12.csv) and open them with
 * auswertung/auswertung.html.
 *
 * Whatever goes wrong here, the visitor gets the image and the page is fine.
 */

/* Same lists as in lib/count.ts, checked by lib/count.test.ts. */
$views = ['start', 'tempo', 'winter', 'diesel', 'auto', 'geld', 'thg', 'foerderung', 'autostrom'];
$clicks = [
    'klick_box_thg', 'klick_box_foerderung',
    'klick_geld_thg', 'klick_geld_foerderung', 'klick_geld_autostrom',
    'klick_anbieter_geldfuereauto', 'klick_anbieter_verivox_thg',
    'klick_anbieter_bund', 'klick_anbieter_verivox_strom',
];
$answers = [
    'antwort_eauto_ja', 'antwort_eauto_nein',
    'antwort_thg_ja', 'antwort_thg_nein', 'antwort_thg_unbekannt',
];
/* Own links that carry ?q=..., for example stromstrecke.de/?q=facebook */
$sources = ['facebook', 'whatsapp', 'youtube', 'forum', 'presse'];

/* Above this many a day, one event is no longer plausible for this site. */
const DAILY_LIMIT = 5000;

function add_counts(string $event, array $groups): void
{
    $dir = dirname(__DIR__) . '/stromstrecke-zaehler';
    if (!is_dir($dir) && !@mkdir($dir, 0700) && !is_dir($dir)) {
        return;
    }
    $now = new DateTime('now', new DateTimeZone('Europe/Berlin'));
    $month = $now->format('Y-m');
    $file = @fopen($dir . '/' . $month . '.csv', 'c+');
    if ($file === false) {
        return;
    }
    if (flock($file, LOCK_EX)) {
        $counts = [];
        while (($line = fgets($file)) !== false) {
            $line = trim($line);
            $cut = strrpos($line, ';');
            if ($cut !== false && ctype_digit(substr($line, $cut + 1))) {
                $counts[substr($line, 0, $cut)] = (int) substr($line, $cut + 1);
            }
        }
        $day = $now->format('Y-m-d') . ';' . $event . ';gesamt;';
        if (($counts[$day] ?? 0) < DAILY_LIMIT) {
            $keys = [$day];
            foreach ($groups as $group => $value) {
                $keys[] = $month . ';' . $event . ';' . $group . ';' . $value;
            }
            foreach ($keys as $key) {
                $counts[$key] = ($counts[$key] ?? 0) + 1;
            }
            $out = "Zeitraum;Ereignis;Gruppe;Wert;Anzahl\n";
            foreach ($counts as $key => $n) {
                $out .= $key . ';' . $n . "\n";
            }
            /* The new text is never shorter than the old one, so overwriting in
               place needs no truncate and a crash cannot leave an empty file. */
            rewind($file);
            fwrite($file, $out);
            fflush($file);
        }
        flock($file, LOCK_UN);
    }
    fclose($file);
}

$param = static fn (string $name): string => is_string($_GET[$name] ?? null) ? $_GET[$name] : '';
$server = static fn (string $name): string => (string) ($_SERVER[$name] ?? '');

$event = $param('e');
$agent = $server('HTTP_USER_AGENT');
$allowed = [
    'GET' => $views,
    'POST' => array_merge($clicks, $answers),
][$server('REQUEST_METHOD')] ?? [];

if (
    in_array($event, $allowed, true)
    /* Browsers say where a request comes from; other sites cannot count here. */
    && in_array($server('HTTP_SEC_FETCH_SITE'), ['', 'same-origin'], true)
    /* A page fetched in advance has not been seen by anyone. */
    && stripos($server('HTTP_SEC_PURPOSE'), 'prefetch') === false
    /* Whoever asks not to be tracked is not counted either. */
    && $server('HTTP_DNT') !== '1' && $server('HTTP_SEC_GPC') !== '1'
    && $agent !== ''
    && !preg_match('/bot|crawl|spider|slurp|preview|headless|lighthouse|curl|wget|python/i', $agent)
) {
    $groups = ['geraet' => preg_match('/Mobi|Android|iPhone|iPad/i', $agent) ? 'handy' : 'computer'];

    if (in_array($param('v'), ['A', 'B'], true)) {
        $groups['variante'] = $param('v');
    }
    $car = $param('a');
    if (preg_match('/^[a-z0-9-]{1,60}\z/', $car) && is_dir(__DIR__ . '/auto/' . $car)) {
        $groups['auto'] = $car;
    }
    /* From the address of our own page, only the label is read and kept. */
    parse_str((string) parse_url($server('HTTP_REFERER'), PHP_URL_QUERY), $query);
    if (in_array($query['q'] ?? '', $sources, true)) {
        $groups['quelle'] = $query['q'];
    }
    add_counts($event, $groups);
}

header('Content-Type: image/gif');
header('Cache-Control: no-store');
echo base64_decode('R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7');
