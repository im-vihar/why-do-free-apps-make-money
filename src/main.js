import './style.css';

import { $ } from './lib/dom.js';
import { mountAuction } from './levels/auction.js';
import { mountDatapoints } from './levels/datapoints.js';
import { mountDarkpatterns } from './levels/darkpatterns.js';
import { mountCalculator } from './levels/calculator.js';

mountAuction($('#toy-auction'));
mountDatapoints($('#toy-datapoints'));
mountDarkpatterns($('#toy-darkpatterns'));
mountCalculator($('#toy-calculator'));
