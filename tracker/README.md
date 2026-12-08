# Fit Culture Progress Tracker

A private, on-device tracker for retreat graduates who can't get the app in their country yet.

- Served at https://fitculture.github.io/program-logic-calc/tracker/
- Everything is saved in the person's own browser (localStorage). There is no server, account or analytics.
- The barcode scanner sends only the barcode number to Open Food Facts (https://world.openfoodfacts.org, ODbL) to look up nutrition.
- Plan targets come from the Master Logic doc (B7 Plans A-E, snacks, shakes; B16 program structures). The person picks their own retreat plan; nothing is assigned.
- Bundled: Montserrat (SIL OFL, fonts/OFL.txt) and ZXing barcode library (Apache 2.0, vendor/ZXING-LICENSE.txt).
