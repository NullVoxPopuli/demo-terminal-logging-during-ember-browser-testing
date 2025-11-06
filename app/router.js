import EmberRouter from '@embroider/router';
import config from 'demo-terminal-logging-during-ember-browser-testing/config/environment';

export default class Router extends EmberRouter {
  location = config.locationType;
  rootURL = config.rootURL;
}

Router.map(function () {});
