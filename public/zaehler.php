<?php
/*
 * Counts how often the pages under /geld/ are opened: one number per day and
 * page. Reads the User-Agent only to skip obvious bots and stores nothing about
 * the visitor: no IP, no cookie, no identifier (see /datenschutz/).
 *
 * The counts live next to the web root, not in it: nobody can fetch them, and
 * they survive a deploy into a new folder. Open them in lima-city's
 * Dateimanager: stromstrecke-zaehler/2026-12.csv
 *
 * Whatever goes wrong here, the visitor gets the image and the page is fine.
 */
$pages = ['geld', 'thg', 'foerderung', 'autostrom'];

function count_view(string $page): void
{
    $dir = dirname(__DIR__) . '/stromstrecke-zaehler';
    if (!is_dir($dir) && !@mkdir($dir, 0700) && !is_dir($dir)) {
        return;
    }
    $now = new DateTime('now', new DateTimeZone('Europe/Berlin'));
    $file = @fopen($dir . '/' . $now->format('Y-m') . '.csv', 'c+');
    if ($file === false) {
        return;
    }
    if (flock($file, LOCK_EX)) {
        $key = $now->format('Y-m-d') . ';' . $page;
        $counts = [];
        while (($line = fgets($file)) !== false) {
            $parts = explode(';', trim($line));
            if (count($parts) === 3 && ctype_digit($parts[2])) {
                $counts[$parts[0] . ';' . $parts[1]] = (int) $parts[2];
            }
        }
        $counts[$key] = ($counts[$key] ?? 0) + 1;
        $out = "Datum;Seite;Aufrufe\n";
        foreach ($counts as $k => $n) {
            $out .= $k . ';' . $n . "\n";
        }
        /* The new text is never shorter than the old one, so overwriting in
           place needs no truncate and a crash cannot leave an empty file. */
        rewind($file);
        fwrite($file, $out);
        fflush($file);
        flock($file, LOCK_UN);
    }
    fclose($file);
}

$page = $_GET['seite'] ?? '';
$agent = $_SERVER['HTTP_USER_AGENT'] ?? '';
if (
    ($_SERVER['REQUEST_METHOD'] ?? '') === 'GET'
    && is_string($page)
    && in_array($page, $pages, true)
    && $agent !== ''
    && !preg_match('/bot|crawl|spider|slurp|preview|headless|curl|wget|python/i', $agent)
) {
    count_view($page);
}

header('Content-Type: image/gif');
header('Cache-Control: no-store');
echo base64_decode('R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7');
