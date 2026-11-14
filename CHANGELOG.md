# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [4.1.4](https://github.com/nextgis/nextgis_frontend/compare/v4.1.3...v4.1.4) (2026-11-14)


### Features

* **ngw:** prepare NGW display fields ([11a0238](https://github.com/nextgis/nextgis_frontend/commit/11a02382407c1be580c003409c333a5c5142185d))





## [4.1.3](https://github.com/nextgis/nextgis_frontend/compare/v4.1.2...v4.1.3) (2026-11-14)


### Bug Fixes

* **leaflet-map-adapter:** invalidate map size on container resize ([87e0024](https://github.com/nextgis/nextgis_frontend/commit/87e002456aaf11b3b4929ca01ae8899e40b4f27b))





## [4.1.2](https://github.com/nextgis/nextgis_frontend/compare/v4.1.1...v4.1.2) (2026-11-14)


### Features

* **react-ngw-map:** add layer option in onLoad ([b70d1e0](https://github.com/nextgis/nextgis_frontend/commit/b70d1e0eb5aea87f0dd8292e14d50a46e24f716e))





## [4.1.1](https://github.com/nextgis/nextgis_frontend/compare/v4.1.0...v4.1.1) (2026-11-13)


### Bug Fixes

* **leaflet-map-adapter:** handle dynamic GeoJSON data replacement ([a5c0e12](https://github.com/nextgis/nextgis_frontend/commit/a5c0e12a5435e18eee8d33836205f66053627ec0))
* **ngw-connector:** handle HTTP errors and empty responses ([ceecd48](https://github.com/nextgis/nextgis_frontend/commit/ceecd4812bc7af76cee01c19312ef15fcc1e2a89))
* **ngw-connector:** isolate connector instances by request context ([4771677](https://github.com/nextgis/nextgis_frontend/commit/47716773ee931e0037e6f273d805b121eeaeebc8))
* **ngw-connector:** track requests and clean up abort listeners ([8627a00](https://github.com/nextgis/nextgis_frontend/commit/8627a00a3999478cbf31ff46968cc3645bbe8cb1))
* **ngw-connector:** use NGW origin and abort Lunkwill polling ([4db8c1a](https://github.com/nextgis/nextgis_frontend/commit/4db8c1afa7748ecdf4baeb8adadeab5232994185))
* **ngw-map:** cleanup identify abort listeners ([0056e38](https://github.com/nextgis/nextgis_frontend/commit/0056e38a84247fc3acc50f29b0ae53025ccd4460))
* **ngw-map:** invalidate stale IMAGE groups on layer changes ([7908f63](https://github.com/nextgis/nextgis_frontend/commit/7908f6307d1b7a4c6e895b7463dbec87f133e9b3))
* **ngw-map:** resolve layer IDs and await fit operations ([d3102e1](https://github.com/nextgis/nextgis_frontend/commit/d3102e15ff35a71bcd3f1072a076148ffaab99d0))
* **react-ngw-map:** coalesce GeoJSON updates ([18707ea](https://github.com/nextgis/nextgis_frontend/commit/18707eaf60f901df3350f2483b20b13624fb47c3))
* **webmap:** maintain base layer IDs on removal ([6700df2](https://github.com/nextgis/nextgis_frontend/commit/6700df26b9c490434064040ee4cd900f61ddc5fc))
* **webmap:** prevent re-registering removed pending layers ([3630945](https://github.com/nextgis/nextgis_frontend/commit/3630945445a7ad07c3baf31f0c2a6683baaf6c65))





# [4.1.0](https://github.com/nextgis/nextgis_frontend/compare/v4.0.2...v4.1.0) (2026-11-11)


### Bug Fixes

* **leaflet-map-adapter:** layer image cleanup ([1d21d99](https://github.com/nextgis/nextgis_frontend/commit/1d21d999f659667a57fd16d8b54ca1496e1773d3))
* **mapblibre-gl-map-adapter:** vector layer style ([644597c](https://github.com/nextgis/nextgis_frontend/commit/644597c202da8f5e9a7e0bace404a4b2f1979dc9))
* **ol-map-adapter:** set correct ratio in image options ([57100e5](https://github.com/nextgis/nextgis_frontend/commit/57100e5881a7fcaf84f7ffd0d069b06f86d494be))


### Features

* **ngw-map:** increase pixel radius ([b9f62a8](https://github.com/nextgis/nextgis_frontend/commit/b9f62a8c3e57d6bacec156d254222ab6b0d918a5))
* **ngw-map:** optimize IMAGE rendering by grouping NGW layers ([0810d58](https://github.com/nextgis/nextgis_frontend/commit/0810d583cb7ce837ef8b33696908b52a329b429b))
* **queue:** align request queue with NextGIS Web ([67c9223](https://github.com/nextgis/nextgis_frontend/commit/67c92236af62de44281771ae8eaf8bffe0e365fc))
* **react-ngw-map:** add geojson layer map component ([17599fb](https://github.com/nextgis/nextgis_frontend/commit/17599fb72b04be56d925636abfc62f1c564d4a97))
* **react-ngw-map:** add identification props ([5ba91c9](https://github.com/nextgis/nextgis_frontend/commit/5ba91c96998b088b709e7e2a13228ab4379ef21a))
* **webmap:** add toplayer option ([cdd871d](https://github.com/nextgis/nextgis_frontend/commit/cdd871d37e99490292a9805537174c8d6f7f58ca))





## [4.0.2](https://github.com/nextgis/nextgis_frontend/compare/v4.0.1...v4.0.2) (2026-11-05)


### Bug Fixes

* **build:** bundle map adapter styles in published packages ([11d4fc8](https://github.com/nextgis/nextgis_frontend/commit/11d4fc8be45e6649d1cc31c4ddc793a8a1d94a62))
* **cesium-map-adapter:** handle points without Z coordinates ([626c2f9](https://github.com/nextgis/nextgis_frontend/commit/626c2f9b446e47719445c0356265928ff88f7d03))
* **utils:** updating query params for relative URL ([8368608](https://github.com/nextgis/nextgis_frontend/commit/836860836babe15817245459d8a1a4b3e5d42b85))





## [4.0.1](https://github.com/nextgis/nextgis_frontend/compare/v4.0.0...v4.0.1) (2026-11-02)


### Bug Fixes

* **demo:** improve example imports and README rendering ([a101bb0](https://github.com/nextgis/nextgis_frontend/commit/a101bb02ece66440fa750ff9d24fb68f43c08b19))
* **demo:** improve responsive layout and README pages ([782d308](https://github.com/nextgis/nextgis_frontend/commit/782d308c0d0989b9e1e5d874f0c0ee3bbe426909))
* **ngw-kit:** support updated NGW basemap QMS API ([4757ea0](https://github.com/nextgis/nextgis_frontend/commit/4757ea0308c1a5541dd3d3979a1bcc171846884f))





# [4.0.0](https://github.com/nextgis/nextgis_frontend/compare/v4.0.0-rc.1...v4.0.0) (2026-08-30)


### Bug Fixes

* **demo:** resolve external dependencies in example import maps ([a90c00d](https://github.com/nextgis/nextgis_frontend/commit/a90c00d12eb01eb4675681a5f871b263f8b36577))
* **leaflet-map-adapter:** preserve pane order for webmap layers ([bc5b471](https://github.com/nextgis/nextgis_frontend/commit/bc5b471c5011c83cdfeae8b0429e2291bd5c8b3a))
* **maplibre-gl-map-adapter:** select full polygon instead of rendered tile fragment ([b3a2570](https://github.com/nextgis/nextgis_frontend/commit/b3a2570c9c7d9d6ca384b56bfa6511791a3f636a))
* **maplibre-gl-map-adapter:** stabilize popup lifecycle ([3250d8c](https://github.com/nextgis/nextgis_frontend/commit/3250d8cc4febe197f46a6d489622f98dce06c23c))





# [4.0.0-rc.2](https://github.com/nextgis/nextgis_frontend/compare/v4.0.0-rc.1...v4.0.0-rc.2) (2026-08-30)


### Bug Fixes

* **maplibre-gl-map-adapter:** select full polygon instead of rendered tile fragment ([b3a2570](https://github.com/nextgis/nextgis_frontend/commit/b3a2570c9c7d9d6ca384b56bfa6511791a3f636a))





# [4.0.0-rc.1](https://github.com/nextgis/nextgis_frontend/compare/v4.0.0-rc.0...v4.0.0-rc.1) (2026-08-29)


### Bug Fixes

* **build:** avoid adapter CSS race during parallel builds ([c88aa19](https://github.com/nextgis/nextgis_frontend/commit/c88aa197bcf5fd2f65793486a4f540d29e685c45))





# [4.0.0-rc.0](https://github.com/nextgis/nextgis_frontend/compare/v4.0.0-alpha.8...v4.0.0-rc.0) (2026-08-27)


### Bug Fixes

* **demo:** preserve adapter and reveal active example ([30f0134](https://github.com/nextgis/nextgis_frontend/commit/30f01344e5f57763192f6d39a56f1add6625fcda))
* **demo:** use generated examples during Docker build ([87668fa](https://github.com/nextgis/nextgis_frontend/commit/87668fa384328874bd3d3381da27c30ee97f6a17))
* **examples:** exclude overlapping MVT features ([f5e275f](https://github.com/nextgis/nextgis_frontend/commit/f5e275f6bb9f251d8b7e50e9e9cccf2d20b626d0))
* **examples:** update demos ([75f3a60](https://github.com/nextgis/nextgis_frontend/commit/75f3a60c1e203ef37fc5c7d15cff5f9847835930))
* **leaflet-map-adapter:** disable zoom snapping for consistent fit bounds ([63afde8](https://github.com/nextgis/nextgis_frontend/commit/63afde84e2aa4d3b8bcbfa52872c9bc3b1b9bb63))
* **maplibre-gl-map-adapter:** back to queryRenderedFeatures from all layers in adapter ([009e41c](https://github.com/nextgis/nextgis_frontend/commit/009e41cceca2fd88d0e46eb9030515bc8b593241))
* **maplibre-gl-map-adapter:** handle popups during programmatic selection ([b8167be](https://github.com/nextgis/nextgis_frontend/commit/b8167bedc89501da0309ca68ab8f917cf2ebcec0))
* **maplibre-gl-map-adapter:** preserve selected features in GeoJSON layers ([4fe3246](https://github.com/nextgis/nextgis_frontend/commit/4fe3246ff4f7438a81deb18c607349ad29cd6fca))
* **maplibre-gl-map-adapter:** set default strokeColor from paint ([0423959](https://github.com/nextgis/nextgis_frontend/commit/04239593813252ef0dcac0e1d53821855ced3e9b))
* **maplibre-gl-map-adapter:** update GeoJSON data when filtering ([cb30459](https://github.com/nextgis/nextgis_frontend/commit/cb3045994dbf52822dacd95fe2dff7f2d94366dc))
* **maplibre-gl-map-adapter:** update raster layer filters ([9484f02](https://github.com/nextgis/nextgis_frontend/commit/9484f02b0d51f73fc2f379b0d17a8ee3e1a37c79))
* **ol-map-adapter:** clear all selected features ([e5e6caf](https://github.com/nextgis/nextgis_frontend/commit/e5e6caffa07a895a48860213930829cbe075d8fc))
* **ol-map-adapter:** restore control styling ([a48d05e](https://github.com/nextgis/nextgis_frontend/commit/a48d05eed2f6801cda7bef370af0eb39db4bfd86))





# [4.0.0-alpha.8](https://github.com/nextgis/nextgis_frontend/compare/v4.0.0-alpha.7...v4.0.0-alpha.8) (2026-08-25)


### Bug Fixes

* **build:** inline dependency CSS in browser bundles ([9eb8417](https://github.com/nextgis/nextgis_frontend/commit/9eb841704b5aeefeda063358464a4bb0e950a991))





# [4.0.0-alpha.7](https://github.com/nextgis/nextgis_frontend/compare/v4.0.0-alpha.6...v4.0.0-alpha.7) (2026-08-24)


### Bug Fixes

* **maplibre-gl-map-adapter:** keep selected features visible without selected paint ([33d57f2](https://github.com/nextgis/nextgis_frontend/commit/33d57f2b9c21808cd5368dc1988ee0e713830dec))
* **ol-map-adapter:** preserve event handlers when removing layers ([d91eed4](https://github.com/nextgis/nextgis_frontend/commit/d91eed48e8e31d35e9f9037ff85742c8a098f537))


### Features

* **demo:** migrate examples to ESM ([191c49f](https://github.com/nextgis/nextgis_frontend/commit/191c49f05f14c2ed5b4809d6fe121b7347bd25be))





# [4.0.0-alpha.6](https://github.com/nextgis/nextgis_frontend/compare/v4.0.0-alpha.5...v4.0.0-alpha.6) (2026-08-24)


### Bug Fixes

* **demo:** switch to jsdelivr cdn in examples ([4199fd1](https://github.com/nextgis/nextgis_frontend/commit/4199fd1a4ce93056df805a240876110f6075e71e))
* **ngw-kit:** omit empty render filter parameter ([b5eb5a6](https://github.com/nextgis/nextgis_frontend/commit/b5eb5a6b76489b331e2ca6e9c6219f74fe45e758))
* **ngw-kit:** support webmap group visibility ([deb8c26](https://github.com/nextgis/nextgis_frontend/commit/deb8c2611c7db05c7e05ff90d76aec40b7c82b9e))
* **ngw:** support boolean vector fields ([06da313](https://github.com/nextgis/nextgis_frontend/commit/06da313cc8380a2fc33c323884701a742cbced15))
* **ngw:** support updated API types ([29d4cdd](https://github.com/nextgis/nextgis_frontend/commit/29d4cdddf620c0ba399441f311c8524b7febc31c))


### Features

* **ngw-kit:** support NGW feature filter expressions ([8fa9a97](https://github.com/nextgis/nextgis_frontend/commit/8fa9a9759fcf9908ba9f2517b00934e2af5e99a8))
* **ngw-types-loader:** install generated types as packages ([a1eabdd](https://github.com/nextgis/nextgis_frontend/commit/a1eabddd6cf82523e02b544410fd6b3a3fc5e632))





# [4.0.0-alpha.5](https://github.com/nextgis/nextgis_frontend/compare/v4.0.0-alpha.4...v4.0.0-alpha.5) (2026-08-21)


### Features

* **qms:** add map controls for QMS services ([52efc43](https://github.com/nextgis/nextgis_frontend/commit/52efc43b8c856eca43a52d27ee68765bf6689269))





# [4.0.0-alpha.4](https://github.com/nextgis/nextgis_frontend/compare/v4.0.0-alpha.3...v4.0.0-alpha.4) (2026-08-18)


### Features

* **qms:** add standalone map adapters ([37d62f3](https://github.com/nextgis/nextgis_frontend/commit/37d62f3b0e6878ef05a4be903a32eec069cf10a8))





# [4.0.0-alpha.3](https://github.com/nextgis/nextgis_frontend/compare/v4.0.0-alpha.2...v4.0.0-alpha.3) (2026-05-28)


### Bug Fixes

* **maplibre-gl-map-adapter:** handle tile URL template matching ([cb8f671](https://github.com/nextgis/nextgis_frontend/commit/cb8f671cec04c36bf667fefa7ccbd2004f253f05))





# [4.0.0-alpha.2](https://github.com/nextgis/nextgis_frontend/compare/v4.0.0-alpha.1...v4.0.0-alpha.2) (2026-05-28)


### Features

* **webmap:** add request option to tileJson ([7cbfb1a](https://github.com/nextgis/nextgis_frontend/commit/7cbfb1a3bbbdf3b68169b4f298cc17b68b71586d))





# [4.0.0-alpha.1](https://github.com/nextgis/nextgis_frontend/compare/v4.0.0-alpha.0...v4.0.0-alpha.1) (2026-05-27)


### Features

* **react:** extend controls parameters ([ea13db5](https://github.com/nextgis/nextgis_frontend/commit/ea13db50318cdd874e90d6974ad47df8daa080e4))
* **webmap:** add layer request options support ([a421974](https://github.com/nextgis/nextgis_frontend/commit/a421974b85b4fed1121f282d7a7c61e6910a3ed9))





# [4.0.0-alpha.0](https://github.com/nextgis/nextgis_frontend/compare/v3.1.0...v4.0.0-alpha.0) (2026-05-12)


### Features

* **control-container:** unify and improve control container ([e00544e](https://github.com/nextgis/nextgis_frontend/commit/e00544e672e887e2b8d4d5f548dd8b2842fd59db))





# [3.1.0](https://github.com/nextgis/nextgis_frontend/compare/v3.0.1...v3.1.0) (2026-03-22)


### Features

* **ngw-kit:** add raster NGW layer filtering ([77858ab](https://github.com/nextgis/nextgis_frontend/commit/77858ab20239f6dee6bffc73b5688c650c77b832))
* **react-ngw-map:** add react-ngw-layer component ([da24246](https://github.com/nextgis/nextgis_frontend/commit/da24246262562d285e62411d961151f7d70a6f0f))





## [3.0.1](https://github.com/nextgis/nextgis_frontend/compare/v3.0.0...v3.0.1) (2025-07-28)


### Bug Fixes

* **ngw-connector:** simplify encoding for client id ([6ec11a9](https://github.com/nextgis/nextgis_frontend/commit/6ec11a971e1c4158a86c6eb66d36773717295db5))





# [3.0.0](https://github.com/nextgis/nextgis_frontend/compare/v3.0.0-alpha.22...v3.0.0) (2025-07-26)


### Bug Fixes

* **item:** property handling in CheckOptions ([3a42122](https://github.com/nextgis/nextgis_frontend/commit/3a42122b130c0893fb332c1d3d7089598ca9f64b))
* **maplibre-gl-map-adapter:** enhance paint handling for stroke and fill properties ([7afb3eb](https://github.com/nextgis/nextgis_frontend/commit/7afb3eb2aa29ead6864c649290bc7a7fe22da1fc))
* **ol-map-adapter:** prevent image adapter tile load function abort on start ([e1493be](https://github.com/nextgis/nextgis_frontend/commit/e1493be688313fe71d4909d0a2b405f40fb603e7))





# [3.0.0-alpha.22](https://github.com/nextgis/nextgis_frontend/compare/v3.0.0-alpha.21...v3.0.0-alpha.22) (2025-05-14)


### Bug Fixes

* update dependencies to use exact versions for self [@nextgis](https://github.com/nextgis) packages ([d27f9d2](https://github.com/nextgis/nextgis_frontend/commit/d27f9d2c6e0413a232961398eba4c075e1792032))





# [3.0.0-alpha.21](https://github.com/nextgis/nextgis_frontend/compare/v3.0.0-alpha.20...v3.0.0-alpha.21) (2025-05-14)


### Bug Fixes

* **leaflet-map-adapter:** remove unused WMS parameters ([8cc5c61](https://github.com/nextgis/nextgis_frontend/commit/8cc5c61ea7ea529062a0bc3b5e288cadc3000ebf))





# [3.0.0-alpha.20](https://github.com/nextgis/nextgis_frontend/compare/v3.0.0-alpha.18...v3.0.0-alpha.20) (2025-05-11)


### Bug Fixes

* **leaflet-map-adapter:** format image layer wms params ([8a79517](https://github.com/nextgis/nextgis_frontend/commit/8a795172d48f4d2085598055eeb0108f8e19063d))
* **maplibre-gl-map-adapter:** fix layer header on update parameters ([6f07e2a](https://github.com/nextgis/nextgis_frontend/commit/6f07e2af6153c922e9d1be50197ed15445a6d47b))
* **ngw-kit:** toggle-layer listener ([77c3b20](https://github.com/nextgis/nextgis_frontend/commit/77c3b20923cd1e6374aba8d61c507a942ab5357f))


### Features

* **maplibre-gl-map-adapter:** implement polygon layer stroke weight ([ac548c4](https://github.com/nextgis/nextgis_frontend/commit/ac548c41b8805b2571c592ef641995fd0ab9127d))
* **ngw-kit:** dismiss feature query default limit ([d38848e](https://github.com/nextgis/nextgis_frontend/commit/d38848eaa271333ecd69a79e3d038ac0c5f9085b))





# [3.0.0-alpha.19](https://github.com/nextgis/nextgis_frontend/compare/v3.0.0-alpha.18...v3.0.0-alpha.19) (2025-01-17)


### Bug Fixes

* **leaflet-map-adapter:** format image layer wms params ([8a79517](https://github.com/nextgis/nextgis_frontend/commit/8a795172d48f4d2085598055eeb0108f8e19063d))
* **maplibre-gl-map-adapter:** fix layer header on update parameters ([6f07e2a](https://github.com/nextgis/nextgis_frontend/commit/6f07e2af6153c922e9d1be50197ed15445a6d47b))





# [3.0.0-alpha.18](https://github.com/nextgis/nextgis_frontend/compare/v3.0.0-alpha.17...v3.0.0-alpha.18) (2025-01-06)


### Bug Fixes

* **ngw-kit:** legend symbols blocks ([e40149d](https://github.com/nextgis/nextgis_frontend/commit/e40149d35fee0d535f01669a29266b0b9a544cb6))
* **ngw-kit:** NgwWebmapItem layer show hide ([4621dff](https://github.com/nextgis/nextgis_frontend/commit/4621dff23dbb6c577b07736c0e8e9e9fd7c2f529))
* remove extra params from image url ([ada21b8](https://github.com/nextgis/nextgis_frontend/commit/ada21b8f86cec46f86a13764cba841bc8bb3636d))
* simplify legend symbol toggle ([8e72da1](https://github.com/nextgis/nextgis_frontend/commit/8e72da1140c86e0020f16211994c9ef5b03dd35f))


### Features

* add legendSymbols state ([60873aa](https://github.com/nextgis/nextgis_frontend/commit/60873aae63cdf5eec11e6d040941c4538ca3d21a))
* make ngw layer legend universal ([2452639](https://github.com/nextgis/nextgis_frontend/commit/24526399ae326bbafcc6ecbd32cc9328aa11ec5f))
* **ngw-kit:** add identify item compose method ([0aa77d9](https://github.com/nextgis/nextgis_frontend/commit/0aa77d9e8b7cfc304cad8d3af7807d3dc547f5bd))
* **ngw-kit:** emit legend symbol change event ([87d8d4e](https://github.com/nextgis/nextgis_frontend/commit/87d8d4ebc62607c055b02c400cdecc9913208372))
* **webmap:** add custom event emit opportunity ([4e78ddc](https://github.com/nextgis/nextgis_frontend/commit/4e78ddcdea384f0996e4cabf024d3e81014322bb))





# [3.0.0-alpha.17](https://github.com/nextgis/nextgis_frontend/compare/v3.0.0-alpha.16...v3.0.0-alpha.17) (2024-12-24)


### Bug Fixes

* api ngw extend may be null ([46dc1aa](https://github.com/nextgis/nextgis_frontend/commit/46dc1aa7015fd6c0aca1ca5640ac40415f4895df))
* remove leaflet image adapter hardcode maxzoom ([78fcd18](https://github.com/nextgis/nextgis_frontend/commit/78fcd184d4c606ba9a218845fb044ed54f2ed1c7))


### Features

* **build-tools:** generate aliases with suffix ([bd54a36](https://github.com/nextgis/nextgis_frontend/commit/bd54a36f85567d4ea034c7c65c37e40a6992d57b))





# [3.0.0-alpha.16](https://github.com/nextgis/nextgis_frontend/compare/v3.0.0-alpha.15...v3.0.0-alpha.16) (2024-10-30)


### Bug Fixes

* **ngw-connector:** optimize cache to prevent unnecessary clearing ([0e30c23](https://github.com/nextgis/nextgis_frontend/commit/0e30c23c57fe9ba26be654104e566250d3e9016f))





# [3.0.0-alpha.15](https://github.com/nextgis/nextgis_frontend/compare/v3.0.0-alpha.14...v3.0.0-alpha.15) (2024-10-28)


### Bug Fixes

* **ngw-kit:** createRasterAdapter show and hide layers ([000691f](https://github.com/nextgis/nextgis_frontend/commit/000691f5336bfca57a4aaf4f259db29ecb8f323f))
* **ngw-kit:** get company logo ([34aa62b](https://github.com/nextgis/nextgis_frontend/commit/34aa62b1db9d77c50f12329446c7fac22be8fa8d))





# [3.0.0-alpha.14](https://github.com/nextgis/nextgis_frontend/compare/v3.0.0-alpha.13...v3.0.0-alpha.14) (2024-10-25)


### Bug Fixes

* **ngw-connector:** request method case sensitive ([754c53b](https://github.com/nextgis/nextgis_frontend/commit/754c53b07a0768c5185fe0f58c776997234adccf))


### Features

* **ngw-connector:** clean cache on every non get request ([8c53943](https://github.com/nextgis/nextgis_frontend/commit/8c53943058923a4a4564f27d422f7c9b3e5c8532))
* **ngw-connector:** return old resource types ([0f628e1](https://github.com/nextgis/nextgis_frontend/commit/0f628e1d42f748c334d7c68ce907be58c2b7604c))





# [3.0.0-alpha.13](https://github.com/nextgis/nextgis_frontend/compare/v3.0.0-alpha.12...v3.0.0-alpha.13) (2024-10-24)


### Bug Fixes

* **ngw-connector:** make cache work with abort ([b82a651](https://github.com/nextgis/nextgis_frontend/commit/b82a651c9e3b935b2de18cd3efe41dac2473dd62))


### Features

* **eslint-config:** upgrade eslint version ([cc7f360](https://github.com/nextgis/nextgis_frontend/commit/cc7f360a9cd436e687d9109a2e16b94b9cd3ae98))





# [3.0.0-alpha.12](https://github.com/nextgis/nextgis_frontend/compare/v3.0.0-alpha.9...v3.0.0-alpha.12) (2024-10-15)


### Bug Fixes

* **ngw-connector:** reexport errors as static ([360ffe4](https://github.com/nextgis/nextgis_frontend/commit/360ffe43150b3474f38aebd51ff80ba341eaa055))


### Features

* **ngw-map:** add fitResource method ([4b90894](https://github.com/nextgis/nextgis_frontend/commit/4b90894ca4a88e761781c42fbc72615c888c3dd7))
* **ngw-types-loader:** add new library for load ngw types ([38a90f4](https://github.com/nextgis/nextgis_frontend/commit/38a90f40cd4b7019e8401c29ef70ad7c1bff51e7))
* rewrite to route requests and ngw tsgen api ([49e4584](https://github.com/nextgis/nextgis_frontend/commit/49e45849eac580ffba9158c181dbcdd550115d79))
* **webmap:** load map before execute set cursor ([5ba1a33](https://github.com/nextgis/nextgis_frontend/commit/5ba1a3309ccd9e47a7153cbe0a40a2c4c2c4e559))





# [3.0.0-alpha.9](https://github.com/nextgis/nextgis_frontend/compare/v3.0.0-alpha.8...v3.0.0-alpha.9) (2024-10-03)


### Features

* **geocoder:** implement Nominatim query params ([4102ce0](https://github.com/nextgis/nextgis_frontend/commit/4102ce057fbd69d3fe3f8636d610dd8675329224))





# [3.0.0-alpha.8](https://github.com/nextgis/nextgis_frontend/compare/v3.0.0-alpha.7...v3.0.0-alpha.8) (2024-09-22)

**Note:** Version bump only for package root





# [3.0.0-alpha.7](https://github.com/nextgis/nextgis_frontend/compare/v3.0.0-alpha.6...v3.0.0-alpha.7) (2024-09-16)


### Features

* **cache:** add cache expirationTime ([4c9f636](https://github.com/nextgis/nextgis_frontend/commit/4c9f636a4b079947ffa13c24e885a6a68dd607c4))
* **cesium-map-adapter:** implement create control method ([7728c94](https://github.com/nextgis/nextgis_frontend/commit/7728c94c9a387fbaf4e3e77e730ed3c58224afa8))
* **ngw-connector:** add cache expirationTime for all requests ([bf4ff74](https://github.com/nextgis/nextgis_frontend/commit/bf4ff748504d394460773af71e654621320ece8c))





# [3.0.0-alpha.6](https://github.com/nextgis/nextgis_frontend/compare/v3.0.0-alpha.5...v3.0.0-alpha.6) (2024-09-12)


### Bug Fixes

* **ngw-connector:** NgwConnectorExtended option redefinition ([3f81838](https://github.com/nextgis/nextgis_frontend/commit/3f81838fec48ebf75de727ebd0db1d2a766a26f2))





# [3.0.0-alpha.5](https://github.com/nextgis/nextgis_frontend/compare/v3.0.0-alpha.4...v3.0.0-alpha.5) (2024-09-12)


### Bug Fixes

* **ngw-kit:** prevent NgwWebmapLayerAdapter extra requests ([3f816af](https://github.com/nextgis/nextgis_frontend/commit/3f816afea367bcff7c996dc64bb59d4b31cf3da1))


### Features

* **ngw-connector:** add experimental route request engine ([2bb8e63](https://github.com/nextgis/nextgis_frontend/commit/2bb8e63a3346e29df654789cc9de5d8a37cc9b07))





# [3.0.0-alpha.4](https://github.com/nextgis/nextgis_frontend/compare/v3.0.0-alpha.3...v3.0.0-alpha.4) (2024-08-29)


### Features

* implement update layer with params ([d5354dd](https://github.com/nextgis/nextgis_frontend/commit/d5354dd6af335e8b1e23e2009c5d257b7713d424))
* **url-runtime-params:** add update method and type safety url params ([8db04df](https://github.com/nextgis/nextgis_frontend/commit/8db04dfff6b6ebeb2cde9b51f96137d0e4df8145))
* **utils:** add updateUrlParams util ([226c894](https://github.com/nextgis/nextgis_frontend/commit/226c8941c7fddc9e245c02bf80e69dce04e24d94))
* **webmap:** add new default map StateItem ([0ed256a](https://github.com/nextgis/nextgis_frontend/commit/0ed256a9ba6c87772bb8eafaaa492aa7a4f7e6d5))


### BREAKING CHANGES

* **webmap:** State item event is now an array
* **url-runtime-params:** Setting an empty parameter no longer removes the property from the URL





# [3.0.0-alpha.3](https://github.com/nextgis/nextgis_frontend/compare/v3.0.0-alpha.2...v3.0.0-alpha.3) (2024-07-30)


### Bug Fixes

* **ngw-connector:** resolve authorization escaping ([8438996](https://github.com/nextgis/nextgis_frontend/commit/8438996bf2766c76daf137895536f570b60e2369))





# [3.0.0-alpha.2](https://github.com/nextgis/nextgis_frontend/compare/v3.0.0-alpha.1...v3.0.0-alpha.2) (2024-07-22)


### Bug Fixes

* **ngw-kit:** check for null fields in ItemRequestParam ([669853d](https://github.com/nextgis/nextgis_frontend/commit/669853d1cc18d9c6115ba3435b06db3a7a924db9))


### Features

* **ngw-connector:** add route client query param ([c665eb5](https://github.com/nextgis/nextgis_frontend/commit/c665eb56f5e6fef57160e6a6a7657a04b92f5868))





# [3.0.0-alpha.1](https://github.com/nextgis/nextgis_frontend/compare/v3.0.0-alpha.0...v3.0.0-alpha.1) (2024-07-09)


### Features

* add withCredentials option ([25eb6b1](https://github.com/nextgis/nextgis_frontend/commit/25eb6b1d7fba6b4eeb1be978f7d0c31d0024eb26))
* **eslint-config:** update config ([8d1bdbf](https://github.com/nextgis/nextgis_frontend/commit/8d1bdbfc575ec0a1107cf735d02c433a28fcb1f6))





# [3.0.0-alpha.0](https://github.com/nextgis/nextgis_frontend/compare/v2.4.1...v3.0.0-alpha.0) (2024-07-09)


### Bug Fixes

* clear code and types ([fdb77d7](https://github.com/nextgis/nextgis_frontend/commit/fdb77d7a71b0cf3859f01c792148550c2eadcc3e))
* **maplibre-gl-map-adapter:** fix geojson adapter select feature method ([e5b09d1](https://github.com/nextgis/nextgis_frontend/commit/e5b09d1c8e5fe606c7d6cecea731174d5d5852a6))
* **ngw-connector:** throw an AbortError ([2c5ce44](https://github.com/nextgis/nextgis_frontend/commit/2c5ce445f51b4214d3daaffaf0a691152a52f705))
* **ngw-connector:** use paramList for caching ([3f4284d](https://github.com/nextgis/nextgis_frontend/commit/3f4284ddf773c37fba16b506e982af8c66346e65))


### Features

* **cache:** do not throw an error outside ([490169d](https://github.com/nextgis/nextgis_frontend/commit/490169daa19b395416fa5b984eeaccf9914a5119))
* drop CancelablePromise usage ([7302649](https://github.com/nextgis/nextgis_frontend/commit/7302649869080fca52e8aca23c4ea51e676857d5))
* **maplibre-gl-map-adapter:** implement feature select and unselect ([2c0cfd7](https://github.com/nextgis/nextgis_frontend/commit/2c0cfd78938ccafa67d8019ce0be7250ec3a14d6))
* **ngw-connector:** rewrite cache and abort mechanics ([3a0982c](https://github.com/nextgis/nextgis_frontend/commit/3a0982c468fc62a4105b4976de4d7749cd5a144f))


### BREAKING CHANGES

* The CancelablePromise is no longer used in frontend libraries. Asynchronous functions no longer return a .cancel() method. Instead, to cancel a request, use the signal from AbortController, which is passed as an argument.





## [2.4.1](https://github.com/nextgis/nextgis_frontend/compare/v2.4.0...v2.4.1) (2024-06-27)


### Bug Fixes

* **ngw-kit:** propagate paramList in fetchNgwLayerItems ([3a8afc9](https://github.com/nextgis/nextgis_frontend/commit/3a8afc9deb5a2bd4c6f0c76b130ce33e9181ea18))





# [2.4.0](https://github.com/nextgis/nextgis_frontend/compare/v2.3.0...v2.4.0) (2024-06-10)


### Bug Fixes

* **react-ngw-map:** react strict mode improvement ([60e6a18](https://github.com/nextgis/nextgis_frontend/commit/60e6a187a4217c7609893ddf7e47286a1e054625))


### Features

* **ngw-connector:** do not cache unless instruction ([0be8caf](https://github.com/nextgis/nextgis_frontend/commit/0be8cafdf283b8298059a770a2332087e795dbae))





# [2.3.0](https://github.com/nextgis/nextgis_frontend/compare/v2.2.3...v2.3.0) (2024-06-07)


### Bug Fixes

* **build-tools:** fix rollup config to resolve node modules in browser ([4f9c6b6](https://github.com/nextgis/nextgis_frontend/commit/4f9c6b6d7ba2e04f4a3e7dc5a0fb3601ed5a3443))
* **cesium-map-adapter:** put mouse click on terrain ([fabb08a](https://github.com/nextgis/nextgis_frontend/commit/fabb08acab638f9bf20542f1d0904a62cae4a718))


### Features

* **cesium-map-adapter:** implement geojson adapter removeLayer method ([8151a19](https://github.com/nextgis/nextgis_frontend/commit/8151a198ff0bfd4ac8d305cd69a3733d39439d1a))
* **cesium-map-adapter:** implement getZoom method ([96ab1c7](https://github.com/nextgis/nextgis_frontend/commit/96ab1c756c3db315f9c1070800d9d35f0e1d10f1))
* **ngw-connector:** implement clearCache method ([17428b1](https://github.com/nextgis/nextgis_frontend/commit/17428b175ecf40b88ecc8fdfbfaf910fa0fc9fb1))
* **ngw-map:** add identify highlight possibility ([40b3f90](https://github.com/nextgis/nextgis_frontend/commit/40b3f908637cadc764585bb41f39c1ece993ab2a))
* **ngw-uploader:** add useTus option ([ef9e06f](https://github.com/nextgis/nextgis_frontend/commit/ef9e06f0f8235bd9a116a14fbaecea84872c5a2b))





## [2.2.3](https://github.com/nextgis/nextgis_frontend/compare/v2.2.2...v2.2.3) (2024-05-06)


### Features

* **leaflet-map-adapter:** implement layer dblclick event ([244f85c](https://github.com/nextgis/nextgis_frontend/commit/244f85ca419125a1a998007557e8483569e50e51))
* **maplibre-gl-map-adapter:** implement layer dblclick event ([3918901](https://github.com/nextgis/nextgis_frontend/commit/39189011646aa10ea82b2aae834a5d92a8d6325d))
* **ngw-map:** add extent check for fit bounds ([9703c2b](https://github.com/nextgis/nextgis_frontend/commit/9703c2b6164de824ce6305e0d3d0f7aecd24f90a))
* **ol-map-adapter:** implement layer dblclick event ([8dcf79b](https://github.com/nextgis/nextgis_frontend/commit/8dcf79bccc1dfa3b314cc5a583b8a906fc033f74))
* **utils:** add checkExtent util ([4c660db](https://github.com/nextgis/nextgis_frontend/commit/4c660db18cfd325611539af523411ad708ed6102))
* **webmap:** add vector layer dblclick event ([38e105f](https://github.com/nextgis/nextgis_frontend/commit/38e105f087725a2723b0139d6c6f80a22b1f9737))





## [2.2.2](https://github.com/nextgis/nextgis_frontend/compare/v2.2.1...v2.2.2) (2024-04-24)


### Bug Fixes

* **leaflet-map-adapter:** image overlay src ([2e4a156](https://github.com/nextgis/nextgis_frontend/commit/2e4a1563fe931c24c35f1f042ddabedabf2270b1))





## [2.2.1](https://github.com/nextgis/nextgis_frontend/compare/v2.2.0...v2.2.1) (2024-04-24)


### Features

* **leaflet-map-adapter:** image adapter requests queue ([c8e43d6](https://github.com/nextgis/nextgis_frontend/commit/c8e43d694e6d4f1fa64652a47e47c72dab50d801))
* **ol-map-adapter:** image adapter requests queue ([2b50e6d](https://github.com/nextgis/nextgis_frontend/commit/2b50e6dcf3557a487254cb5f5fcf1bc4c5d2646c))
* **queue:** add new library to manage concurrent asynchronous tasks ([db6ef12](https://github.com/nextgis/nextgis_frontend/commit/db6ef123cddad7c93642d3afadc17de703224d6e))





# [2.2.0](https://github.com/nextgis/nextgis_frontend/compare/v2.1.1...v2.2.0) (2024-04-17)


### Bug Fixes

* **ol-map-adapter:** do not emit map mouse events with no coords ([a3fa11c](https://github.com/nextgis/nextgis_frontend/commit/a3fa11cde1eb6fd2fe11786f4132ffbab9468620))


### Features

* **leaflet-map-adapter:** abort image adapter request on map move ([24fa9ae](https://github.com/nextgis/nextgis_frontend/commit/24fa9aec332648a5319e963c40a51bf7bae9cbf2))
* **ol-map-adapter:** abort image adapter request on map move ([976dadc](https://github.com/nextgis/nextgis_frontend/commit/976dadc4724d64f29d76275d93ac7eae3269af15))





## [2.1.1](https://github.com/nextgis/nextgis_frontend/compare/v2.1.0...v2.1.1) (2024-04-07)


### Features

* **ngw-kit:** add geojson adapter customization ([7282ee4](https://github.com/nextgis/nextgis_frontend/commit/7282ee42562b81fa7b8b69ec3f605223c530b610))





# [2.1.0](https://github.com/nextgis/nextgis_frontend/compare/v2.0.3...v2.1.0) (2024-04-03)


### Bug Fixes

* **leaflet-map-adapter:** min zoom behavior ([c02c30e](https://github.com/nextgis/nextgis_frontend/commit/c02c30ec7cb3fe37683544282d1ca78610a5cf15))
* **leaflet-map-adapter:** minZoom behavior ([184dee7](https://github.com/nextgis/nextgis_frontend/commit/184dee7040298dae34fcbdb9f129daef0c0f9561))
* **maplibre-gl-map-adapter:** getZoom method for zero level ([944428d](https://github.com/nextgis/nextgis_frontend/commit/944428d2d74f37636ad48d50096163dfd1ef1b79))
* **webmap:** set zoom with bounds on init ([f97e5c4](https://github.com/nextgis/nextgis_frontend/commit/f97e5c447d561da116510a21744a47933569c1b2))


### Features

* **leaflet-map-adapter:** implement update tileLayer method ([0889a2e](https://github.com/nextgis/nextgis_frontend/commit/0889a2e6d134da2621c999e3fc6b7288379f786a))





## [2.0.3](https://github.com/nextgis/nextgis_frontend/compare/v2.0.2...v2.0.3) (2024-03-25)

**Note:** Version bump only for package root





## [2.0.2](https://github.com/nextgis/nextgis_frontend/compare/v2.0.1...v2.0.2) (2024-03-20)


### chore

* handling of third-party map libraries dependencies ([3c38499](https://github.com/nextgis/nextgis_frontend/commit/3c384996ada1f818f52fc02a77d3b2e812d5681c))


### BREAKING CHANGES

* For integration with different mapping libraries, the relevant npm packages must now be installed manually:  use `ol` for @nextgis/ngw-ol; `leaflet` for @nextgis/ngw-leaflet and `maplibre-gl` for @nextgis/ngw-maplibre-gl





## [2.0.1](https://github.com/nextgis/nextgis_frontend/compare/v2.0.0...v2.0.1) (2024-03-19)


### Bug Fixes

* **react-ngw-map:** map control duplication ([c97e650](https://github.com/nextgis/nextgis_frontend/commit/c97e650f7435e4535c1ef09232a1f5695dd855c3))





# [2.0.0](https://github.com/nextgis/nextgis_frontend/compare/v2.0.0-alpha.2...v2.0.0) (2024-03-19)


### Bug Fixes

* **ngw-uploader:** group get display_name name ([44ac620](https://github.com/nextgis/nextgis_frontend/commit/44ac62020a3187fc05ad33e42633404c8f5210ba))





# [2.0.0-alpha.2](https://github.com/nextgis/nextgis_frontend/compare/v2.0.0-alpha.0...v2.0.0-alpha.2) (2024-03-15)


### Bug Fixes

* **leaflet-map-adapter:** wms layer transparency default value ([a83ea5a](https://github.com/nextgis/nextgis_frontend/commit/a83ea5a821275f4b5273c818246a3249ec64e407))


### Features

* **ol-map-adapter:** make compatible with ol v9 ([2fced80](https://github.com/nextgis/nextgis_frontend/commit/2fced806891d8391282313849e7c6fd8eeee0661))





# [2.0.0-alpha.1](https://github.com/nextgis/nextgis_frontend/compare/v2.0.0-alpha.0...v2.0.0-alpha.1) (2024-03-13)


### Features

* **ol-map-adapter:** make compatible with ol v9 ([7f684d4](https://github.com/nextgis/nextgis_frontend/commit/7f684d4feff8ea7eced4ce45063612e60c30c021))





# [2.0.0-alpha.0](https://github.com/nextgis/nextgis_frontend/compare/v1.19.5...v2.0.0-alpha.0) (2024-03-04)


### Bug Fixes

* **ngw-connector:** do not request if signal is aborted ([4386fff](https://github.com/nextgis/nextgis_frontend/commit/4386fff0b1889780148c0574703aaf5cb822e3b4))
* **ngw-connector:** get one resource caching ([dd6952f](https://github.com/nextgis/nextgis_frontend/commit/dd6952ff7c1f407cdd2e7529ce7546b4373c1e0f))


### Code Refactoring

* rename mapbox to maplibre in library names and imports ([b43f93d](https://github.com/nextgis/nextgis_frontend/commit/b43f93d600dedd932b5f6e8dec1489044337b438))
* **vue:** relocate vue-related libraries to nextgis_frontend_vue2 repo ([5140df2](https://github.com/nextgis/nextgis_frontend/commit/5140df2326547331178045112b3cef2a4c9f4bc5))


### Features

* get package dependencies from tsconfig paths ([ff5a70f](https://github.com/nextgis/nextgis_frontend/commit/ff5a70fd4b681b21bf194b0233b4f0e5c70aebf3))


### BREAKING CHANGES

* @nextgis/mapboxgl-map-adapter -> @nextgis/maplibre-gl-map-adapter
* @nextgis/ngw-mapbox -> @nextgis/ngw-maplibre-gl
* @nextgis/react-ngw-mapbox -> @nextgis/react-ngw-maplibre-gl
* In various modules, imports of MapboxglMapAdapter and related types have been updated to their MaplibreGLMapAdapter equivalents.
* **vue:** @nextgis/vue-ngw-leaflet -> @nextgis/vue2-ngw-leaflet
* **vue:** @nextgis/vue-ngw-ol -> @nextgis/vue2-ngw-ol
* **vue:** @nextgis/vue-ngw-mapbox -> @nextgis/vue2-ngw-maplibregl
* **vue:** @nextgis/vue-ngw-map -> @nextgis/vue2-ngw-map
* **vue:** @nextgis/vuetify-ngw-components -> @nextgis/vue2-ngw-vuetify
* **vue:** @nextgis/vuex-ngw -> @nextgis/vue2-ngw-vuex





## [1.19.5](https://github.com/nextgis/nextgis_frontend/compare/v1.19.4...v1.19.5) (2024-01-22)


### Bug Fixes

* **mapbpx-map-adapter:** geojson getBounds return undefined ([26e690a](https://github.com/nextgis/nextgis_frontend/commit/26e690a19aea9312f54e638ecca9710d54b84627))





## [1.19.4](https://github.com/nextgis/nextgis_frontend/compare/v1.19.3...v1.19.4) (2023-12-15)


### Features

* **leaflet-map-adapter:** implement vector layer label from callback ([f0ed7cc](https://github.com/nextgis/nextgis_frontend/commit/f0ed7cc73549b3aeae604bd33e8c9adca856f53d))
* **mapboxgl-map-adapter:** implement vector layer label from callback ([1036906](https://github.com/nextgis/nextgis_frontend/commit/10369061ce3001f675bd750d567582ada60ca1a9))





## [1.19.3](https://github.com/nextgis/nextgis_frontend/compare/v1.19.2...v1.19.3) (2023-12-13)


### Features

* **react-ngw-map:** watch extent parameter ([1670182](https://github.com/nextgis/nextgis_frontend/commit/1670182f0ef7e2e8ac8f8da9a4de0553e114b408))





## [1.19.2](https://github.com/nextgis/nextgis_frontend/compare/v1.19.0...v1.19.2) (2023-12-13)


### Bug Fixes

* **geocoder:** set nominatim geocoder options ([2ae48c4](https://github.com/nextgis/nextgis_frontend/commit/2ae48c43e4a25b6301edd33fd3b62931cb9157f6))





## [1.19.1](https://github.com/nextgis/nextgis_frontend/compare/v1.19.0...v1.19.1) (2023-12-13)

**Note:** Version bump only for package root





# [1.19.0](https://github.com/nextgis/nextgis_frontend/compare/v1.18.21...v1.19.0) (2023-11-24)


### Features

* **ngw-connector:** add legend symbol response interface ([fbbd3c3](https://github.com/nextgis/nextgis_frontend/commit/fbbd3c317d8fe25943cdb7578151df8677719115))
* **ngw-kit:** implement legend for raster layer ([91ca2e5](https://github.com/nextgis/nextgis_frontend/commit/91ca2e581685c441581a3cd9cd09b49d98c05dc2))
* **ngw-kit:** implement legend for webmap ([c8b904d](https://github.com/nextgis/nextgis_frontend/commit/c8b904df384e725161040f2803bf0023f5f5c0f6))
* **webmap:** implement legend methods ([6049ef8](https://github.com/nextgis/nextgis_frontend/commit/6049ef88745a47e324793d594fd18384a927c9d2))





## [1.18.21](https://github.com/nextgis/nextgis_frontend/compare/v1.18.20...v1.18.21) (2023-11-18)


### Features

* **ngw-kit:** do not interact with webmap no identifiable layers ([0f7afd3](https://github.com/nextgis/nextgis_frontend/commit/0f7afd3c593e6d89c1f11c6c1a66579102cb79b1))





## [1.18.20](https://github.com/nextgis/nextgis_frontend/compare/v1.18.19...v1.18.20) (2023-11-17)

**Note:** Version bump only for package root





## [1.18.19](https://github.com/nextgis/nextgis_frontend/compare/v1.18.18...v1.18.19) (2023-11-14)


### Bug Fixes

* **geocoder:** error handling ([8ee4ba7](https://github.com/nextgis/nextgis_frontend/commit/8ee4ba7c4d0f7376265712137cf75781bb4e95ec))





## [1.18.18](https://github.com/nextgis/nextgis_frontend/compare/v1.18.17...v1.18.18) (2023-11-14)


### Features

* **geocoder:** search error handling ([0fbd0cb](https://github.com/nextgis/nextgis_frontend/commit/0fbd0cb1f6b556ef835b78157dde646bd2cd9f31))





## [1.18.17](https://github.com/nextgis/nextgis_frontend/compare/v1.18.16...v1.18.17) (2023-11-13)


### Features

* **geocoder:** implement reverse geocoding ([8db1f5c](https://github.com/nextgis/nextgis_frontend/commit/8db1f5c4cb8996c3ef9f3d0f2a8a9909c94ab256))





## [1.18.16](https://github.com/nextgis/nextgis_frontend/compare/v1.18.15...v1.18.16) (2023-11-01)


### Bug Fixes

* **react-ngw-map:** control container reactive style ([a6d8ff0](https://github.com/nextgis/nextgis_frontend/commit/a6d8ff0c95e830577c033102c755372b1011576e))





## [1.18.15](https://github.com/nextgis/nextgis_frontend/compare/v1.18.14...v1.18.15) (2023-11-01)


### Features

* **webmap:** add control getContainer optional method ([bdbe58f](https://github.com/nextgis/nextgis_frontend/commit/bdbe58f4cee74d8ead2263e54d7f3bfa80069b10))





## [1.18.14](https://github.com/nextgis/nextgis_frontend/compare/v1.18.13...v1.18.14) (2023-10-30)


### Features

* **react-ngw-map:** update on MapControl props change ([a328a71](https://github.com/nextgis/nextgis_frontend/commit/a328a711ab689d20960fbe1f855c5bb268608070))





## [1.18.13](https://github.com/nextgis/nextgis_frontend/compare/v1.18.12...v1.18.13) (2023-10-19)


### Bug Fixes

* **mapboxgl-map-adapter:** circle stroke issue ([c4325c9](https://github.com/nextgis/nextgis_frontend/commit/c4325c90d3f0eac7d6fb55138abdfbeaf7ab2bd5))





## [1.18.12](https://github.com/nextgis/nextgis_frontend/compare/v1.18.11...v1.18.12) (2023-10-17)


### Features

* **mapboxgl-map-adapter:** add popup on mouse hover options ([358df67](https://github.com/nextgis/nextgis_frontend/commit/358df67f38b9ac378163735489364250cfa97520))
* **ngw-kit:** use geom for identify from wkt string direct ([b7dfdb0](https://github.com/nextgis/nextgis_frontend/commit/b7dfdb06aba8734258f4e05d1a918042c0dfff6d))
* **util:** add getSquarePolygon function ([823c3a8](https://github.com/nextgis/nextgis_frontend/commit/823c3a84293ca78b1d7e9a2e317dbf174108285f))





## [1.18.11](https://github.com/nextgis/nextgis_frontend/compare/v1.18.10...v1.18.11) (2023-10-16)


### Features

* **expression:** improve expression; pass some mapbox-gl-js tests ([51b9387](https://github.com/nextgis/nextgis_frontend/commit/51b93878a919d19e71d31cb89eacb12ff3eeee0a))





## [1.18.10](https://github.com/nextgis/nextgis_frontend/compare/v1.18.9...v1.18.10) (2023-10-12)


### Features

* **vuetify-ngw-components:** improve NgwLayersList ([c3549fa](https://github.com/nextgis/nextgis_frontend/commit/c3549fa6d10259d1bceed5f9c6fb4f6359a74074))


### Performance Improvements

* **expression:** consider breaks in evaluate ([41360a7](https://github.com/nextgis/nextgis_frontend/commit/41360a7e0d4e0ad9439397d0bc600fed0810fba5))





## [1.18.9](https://github.com/nextgis/nextgis_frontend/compare/v1.18.8...v1.18.9) (2023-10-10)


### Bug Fixes

* **ngw-kit:** do not fetch feature extensions by default ([278b5eb](https://github.com/nextgis/nextgis_frontend/commit/278b5ebf07c8aa1d3258aae49a010ac066291373))
* **react-ngw-map:** do not recreate ngwMap on props change ([1e21291](https://github.com/nextgis/nextgis_frontend/commit/1e212915962a9c68b27bbbb1d656e6cb283d5aed))





## [1.18.8](https://github.com/nextgis/nextgis_frontend/compare/v1.18.7...v1.18.8) (2023-10-09)


### Bug Fixes

* **react-ngw-map:** add comparison check for props ([614ebe3](https://github.com/nextgis/nextgis_frontend/commit/614ebe309bfc7474e3b0aac9bff2cf77e6e07f0f))


### Features

* **vuex:** drop out for feature store support ([3af5558](https://github.com/nextgis/nextgis_frontend/commit/3af5558f791e9cb9c4d3fd916976e507f17e5ccb))





## [1.18.7](https://github.com/nextgis/nextgis_frontend/compare/v1.18.6...v1.18.7) (2023-10-08)


### Bug Fixes

* **mapboxgl-map-adapter:** fix anchor position ([9574e0e](https://github.com/nextgis/nextgis_frontend/commit/9574e0e78daae9c80ff4f89f7f1b4095df9f01b0))





## [1.18.6](https://github.com/nextgis/nextgis_frontend/compare/v1.18.5...v1.18.6) (2023-10-08)


### Features

* **icons:** remove svg rotation ([6bd030a](https://github.com/nextgis/nextgis_frontend/commit/6bd030ad8c57950138586cb45a02200fabea1d0c))
* **leflet-map-adapter:** add icon rotate ([a3ab9c1](https://github.com/nextgis/nextgis_frontend/commit/a3ab9c1f0f5cc822d3a92d0846ff6bdfc6824027))
* **mapboxgl-map-adapter:** add icon rotate ([69919ab](https://github.com/nextgis/nextgis_frontend/commit/69919abc24e87f026152fe1446f9b3e317098f88))
* **ol-map-adapter:** add icon rotate ([ea2bc81](https://github.com/nextgis/nextgis_frontend/commit/ea2bc81077f73c98ea330ea4d2f1e0b7b9a4f9a8))





## [1.18.5](https://github.com/nextgis/nextgis_frontend/compare/v1.18.4...v1.18.5) (2023-10-07)


### Bug Fixes

* **icons:** rotate ([5e5012c](https://github.com/nextgis/nextgis_frontend/commit/5e5012cd7f04d0a7537bf7323ec69b26ba94d619))





## [1.18.4](https://github.com/nextgis/nextgis_frontend/compare/v1.18.3...v1.18.4) (2023-10-07)


### Features

* **icons:** rotate icons ([4a3ed01](https://github.com/nextgis/nextgis_frontend/commit/4a3ed0125c1726eeb1a8a17860367e50dfb5f2b0))





## [1.18.3](https://github.com/nextgis/nextgis_frontend/compare/v1.18.2...v1.18.3) (2023-10-06)


### Bug Fixes

* **cancelable-promise:** export CancelError ([caea5ff](https://github.com/nextgis/nextgis_frontend/commit/caea5ff53c4b48b161d9504aa560585d45c1836a))


### Features

* **geocoder:** improve NgwProvider ([2599feb](https://github.com/nextgis/nextgis_frontend/commit/2599febaf11bb073b0912814cbf4750fa2a96427))
* **ngw-kit:** add like and ilike in featureLayerUtils query ([ebe7f17](https://github.com/nextgis/nextgis_frontend/commit/ebe7f17fe7ac55f294347a64c8c848c10bb7ce01))





## [1.18.2](https://github.com/nextgis/nextgis_frontend/compare/v1.18.1...v1.18.2) (2023-10-04)


### Bug Fixes

* **icons:** icon rotation now works ([1e90837](https://github.com/nextgis/nextgis_frontend/commit/1e90837b3fa5f38a3fbc5de835c9cf016c0b16cb))





## [1.18.1](https://github.com/nextgis/nextgis_frontend/compare/v1.18.0...v1.18.1) (2023-10-03)


### Performance Improvements

* **mapbox-map-adapter:** use expression for native painting ([f6889af](https://github.com/nextgis/nextgis_frontend/commit/f6889aff5e0f8cd013df309f8ff6de2b53d96eea))





# [1.18.0](https://github.com/nextgis/nextgis_frontend/compare/v1.17.0...v1.18.0) (2023-10-02)


### Features

* **expression:** add expression package alpha ([5f2bd7a](https://github.com/nextgis/nextgis_frontend/commit/5f2bd7ad9a7321358cbfd74ee19a88fc0647da31))
* **expression:** add interpolation and string expressions ([4f9491a](https://github.com/nextgis/nextgis_frontend/commit/4f9491a4b2afe5a677d86c17008972cae402f623))





# [1.17.0](https://github.com/nextgis/nextgis_frontend/compare/v0.5.0...v1.17.0) (2023-09-25)


### Bug Fixes

* **build:** control-container extract css ([ff15f22](https://github.com/nextgis/nextgis_frontend/commit/ff15f221bd46de3d0e32aaa2735f7224d49b24fc))
* **build:** fix item index.js error ([f1450fd](https://github.com/nextgis/nextgis_frontend/commit/f1450fda04c7afe18d642622b772925489998147))
* **cancelable-promise:** do not cancel already complate promise ([b80bacb](https://github.com/nextgis/nextgis_frontend/commit/b80bacbd3b5fec57ad916bbe2be95b7a34f5e7ec))
* **cancelable-promise:** handle error for CancelablePromise.all ([56bf41e](https://github.com/nextgis/nextgis_frontend/commit/56bf41e472db1191466b4b1bee60fc079b1f22f8))
* **cesium-map-adapter:** extent from bounding sphere ([0de1f71](https://github.com/nextgis/nextgis_frontend/commit/0de1f71e5c6fd474095a7e29876630585aa4b49d))
* **cesium-map-adapter:** set layer adapters request headers ([1430387](https://github.com/nextgis/nextgis_frontend/commit/1430387627af0b6a593ff1b64c9f86979344de5c))
* **cesium-map-adapter:** update geojson adapter ([6566e0c](https://github.com/nextgis/nextgis_frontend/commit/6566e0c5a7295c9ed796963fc5307479871d10f5))
* **cesium:** add check for telset3d adapter addLayer ([3a05937](https://github.com/nextgis/nextgis_frontend/commit/3a05937b88858866b3decf983699ff6821471650))
* **cesium:** cesium geojson layer style ([36fbc74](https://github.com/nextgis/nextgis_frontend/commit/36fbc745681fdffec3d02c24f469da49ddd26773))
* **cesium:** change geojson extrude height set ([6fe70b8](https://github.com/nextgis/nextgis_frontend/commit/6fe70b82c3160a42a5a7d818c2664d811e726e41))
* **cesium:** disable zoom undergroung ([13ea7db](https://github.com/nextgis/nextgis_frontend/commit/13ea7dbd7c42bb5feffdaa7a0be7215ccdf2a212))
* **cesium:** do not clamp to ground 3d geojson ([080fc0d](https://github.com/nextgis/nextgis_frontend/commit/080fc0d423c5935137f5a7ee5819c5238b66a8e4))
* **cesium:** empty default imagery provider ([c753819](https://github.com/nextgis/nextgis_frontend/commit/c753819c21cf63d2730074430fa8bbb2f040b541))
* **cesium:** fitBounds for not Scene3D modes ([4b3f12f](https://github.com/nextgis/nextgis_frontend/commit/4b3f12f4b338e77a304f6a6705bacb8d049cee2f))
* **cesium:** fix Tilset3D setHeight ([68a64af](https://github.com/nextgis/nextgis_frontend/commit/68a64afea39ddad04bba9b5e5fe0c1004d82deb3))
* **cesium:** geojson terrainsample ([9d0ed5e](https://github.com/nextgis/nextgis_frontend/commit/9d0ed5ee417e09d31cfa9ccecbda1be23ac98947))
* **cesium:** GeoJsonAdapter pin color from empty string ([50e65b1](https://github.com/nextgis/nextgis_frontend/commit/50e65b16dd3c0c82edfe22b6c511876acd47f29a))
* **cesium:** remove default imagery provider ([006c09f](https://github.com/nextgis/nextgis_frontend/commit/006c09f35eb82fce7dd58049ac123fc406f247e4))
* **cesium:** scene requestRender on layers visibility change ([417b2e8](https://github.com/nextgis/nextgis_frontend/commit/417b2e8d0aa4b7f916648c3bf8f549e5d475c09b))
* **cesium:** TileAdapter baselayer ordering ([2edad34](https://github.com/nextgis/nextgis_frontend/commit/2edad340db47b3d6d4126ebdb2a017ac6287dacd))
* **cesium:** TileLayer ordering ([50df2f7](https://github.com/nextgis/nextgis_frontend/commit/50df2f72cd66ac8f70301a331252cfbb1d11910d))
* **cesium:** Tileset#DAdapter set terrain height ([90b8563](https://github.com/nextgis/nextgis_frontend/commit/90b85632a5cf553c227522c4970b4e95151af885))
* **cesium:** Tilset3D adapter paint ([c27c7e0](https://github.com/nextgis/nextgis_frontend/commit/c27c7e01224f27449f1c3c5196ef89458949a548))
* **control-container:** style url ([323e1b2](https://github.com/nextgis/nextgis_frontend/commit/323e1b2f7744bff363846816a8cf3a00b4a8999d))
* **demo:** import utils from cdn ([5c8d715](https://github.com/nextgis/nextgis_frontend/commit/5c8d7159865848493f6ff03e40b0fcf983dab664))
* **demo:** remove layer id from ngw properties filter example ([4ab035b](https://github.com/nextgis/nextgis_frontend/commit/4ab035b6c15fae39c72a1157d0cf3ad8141a962a))
* **demo:** show codepen icon ([67e1cc6](https://github.com/nextgis/nextgis_frontend/commit/67e1cc6742ea5d643ff2474c7fa7cfa7874d9cc7))
* **examples:** check paint opacity is number ([54879d8](https://github.com/nextgis/nextgis_frontend/commit/54879d8c110f4cf2b341f0f2e6aaa886e2c8fd3e))
* **examples:** rapair examples ([abaa2d0](https://github.com/nextgis/nextgis_frontend/commit/abaa2d088d8e86567ba3a6a8c9ab80824c3f5226))
* **examples:** set type for ngw_resource highlight layer ([fd2ddc5](https://github.com/nextgis/nextgis_frontend/commit/fd2ddc5612d0a8ca0e08ffcaa2dea1f4398e66a7))
* improve node/browser splitting ([8776970](https://github.com/nextgis/nextgis_frontend/commit/87769708a5eef959eca40bdce4c32dcc310eb608))
* **item:** check if property changed before set new value ([938af41](https://github.com/nextgis/nextgis_frontend/commit/938af41143cfad0c29695bfe97fa1112a4769704))
* **item:** protect tree children arrays from modiffy ([1c87385](https://github.com/nextgis/nextgis_frontend/commit/1c8738599cdf167ee48f964f5b74aa5c58752763))
* **leafelet-map-adapter:** safe make remote options ([3f87bb6](https://github.com/nextgis/nextgis_frontend/commit/3f87bb6fef2fe43af195d4af839a6ff4c68a2483))
* **leafelt-map-adapter:** selected layer click event param ([664fc7f](https://github.com/nextgis/nextgis_frontend/commit/664fc7f2436b577972f82198259b7fc69bca1c90))
* **leaflet-map-adapter:** add getBounds validation ([9ed7ddd](https://github.com/nextgis/nextgis_frontend/commit/9ed7ddda1db416b6540447c0b6b0fe12354dccdb))
* **leaflet-map-adapter:** fix BaseAdapter pane zIndex set ([80ff87e](https://github.com/nextgis/nextgis_frontend/commit/80ff87e3576a817056ed28c1e9aa0e19274ceabf))
* **leaflet-map-adapter:** geojson selection ([933507a](https://github.com/nextgis/nextgis_frontend/commit/933507a7fe61825c4742617073cd2c21deabe69d))
* **leaflet-map-adapter:** init center option ([98bf77b](https://github.com/nextgis/nextgis_frontend/commit/98bf77bf84f6f13ed23e50d0a8d7e4e5b87ce673))
* **leaflet-map-adapter:** maxBounds hotfix ([fc8069e](https://github.com/nextgis/nextgis_frontend/commit/fc8069ebc01d7beaaa308f96a53326c1abe933ca))
* **leaflet-map-adapter:** popup content height ([785ed43](https://github.com/nextgis/nextgis_frontend/commit/785ed433629afa55aca4a1464c33f802e48e9255))
* **leaflet-map-adapter:** repain unSelectOnSecondClick ([0d5fa65](https://github.com/nextgis/nextgis_frontend/commit/0d5fa65418ea3e088f5899f7b8c8e633f5a3317c))
* **leaflet-map-adapter:** resolve geojson adapter layerdefinition problem ([86e8ca6](https://github.com/nextgis/nextgis_frontend/commit/86e8ca66cab8a941b8d4a7df31f99cc2bd2d454b))
* **leaflet-map-adapter:** return zero from getZoom ([696df53](https://github.com/nextgis/nextgis_frontend/commit/696df5351a92a52a67d94328b735934437267620))
* **leaflet:** RemoteTileLayer mixin removeTile method ([316145d](https://github.com/nextgis/nextgis_frontend/commit/316145d63c699b3302ad62749656e4d64ecb44af))
* **leaflet:** remove forgotten console logs ([a58b323](https://github.com/nextgis/nextgis_frontend/commit/a58b3237ef8a71ee1d8afd80c8d5a9790f638ca6))
* **mapbox-gl-js:** fix for babel build ([6102fd1](https://github.com/nextgis/nextgis_frontend/commit/6102fd1344898bc2ac911406f7e993185cf08760))
* **mapbox-map-adapter:** change osm adapter url ([dae78cd](https://github.com/nextgis/nextgis_frontend/commit/dae78cd689924fb6a12a403b1a3fc220dce32e58))
* **mapbox-map-adapter:** point paint stroke color ([27a9972](https://github.com/nextgis/nextgis_frontend/commit/27a99727a5a1429e57ff402b7573977bc8dafe42))
* **mapbox-map-adapter:** popup on hover ([eaf176f](https://github.com/nextgis/nextgis_frontend/commit/eaf176f885866c1750747e9a09c5d9c386ec6cc2))
* **mapbox-map-adapter:** remove type prop frm native paint ([30296bc](https://github.com/nextgis/nextgis_frontend/commit/30296bc2617c9a4189e82d0bc98b408436dd2848))
* **mapbox-map-adapter:** show label not only for filtered layer ([842ec73](https://github.com/nextgis/nextgis_frontend/commit/842ec73809a821e1e4fae4de0b0112c920c9dd2c))
* **mapbox:** beforeRemove check for map exist ([a21268e](https://github.com/nextgis/nextgis_frontend/commit/a21268e391a36c83179759fb85108068aca0e836))
* **mapbox:** disable mapbox image layer ([054c23d](https://github.com/nextgis/nextgis_frontend/commit/054c23d8d66cdefecfa14e742f62fc989d685615))
* **mapbox:** fix geojson adapter clean method ([196e75a](https://github.com/nextgis/nextgis_frontend/commit/196e75ae3c019ee1c1f5628113605afa88deef9a))
* **mapbox:** geojson adapter select ([5770769](https://github.com/nextgis/nextgis_frontend/commit/57707697472b6f4affa4a2e1a00fac1f8db4173c))
* **mapbox:** geojson getFeatures method return whole source data ([d5b2afa](https://github.com/nextgis/nextgis_frontend/commit/d5b2afa83077052daffcd622721204c2e0fdea75))
* **mapbox:** geojson getSelected method ([17adcb6](https://github.com/nextgis/nextgis_frontend/commit/17adcb667bcbba4c1eaaf8d68a85dea414fb3d69))
* **mapbox:** geojson layer selection with nativeFilter option ([f8d591d](https://github.com/nextgis/nextgis_frontend/commit/f8d591db9afe75c529310edc73bc54332db27804))
* **mapboxgl-map-adapter:** clean popup on vectorlayer remove ([b998ee9](https://github.com/nextgis/nextgis_frontend/commit/b998ee98445b1415cf06e597be24ad8782199857))
* **mapboxgl-map-adapter:** disable unselect on label hover out ([5bad3dd](https://github.com/nextgis/nextgis_frontend/commit/5bad3dd63fba219bf5720b53daf0133ccb3daa46))
* **mapboxgl-map-adapter:** fix onSelect event ([95e3d20](https://github.com/nextgis/nextgis_frontend/commit/95e3d203d01e71f4427991fb01c2dd3a490e5995))
* **mapboxgl-map-adapter:** geojson addlayer protected methods ([b4edd90](https://github.com/nextgis/nextgis_frontend/commit/b4edd90486e5a7c75e5bdbedb18b2e4fb4cbea59))
* **mapboxgl-map-adapter:** parse mapAdapterOptions ([eadad64](https://github.com/nextgis/nextgis_frontend/commit/eadad6486b304e63008c352edb65cb3521918b72))
* **mapboxgl-map-adapter:** remove image source on layer remove ([0172847](https://github.com/nextgis/nextgis_frontend/commit/0172847a40e682b185c089cf328106fe5111a469))
* **mapboxgl-map-adapter:** repair unselectOnSecondClick ([6756d80](https://github.com/nextgis/nextgis_frontend/commit/6756d80c4a103a3a489bb4ce2683dc212513a52b))
* **mapboxgl-map-adapter:** select features by propertiesfilter improve ([f603c58](https://github.com/nextgis/nextgis_frontend/commit/f603c58c272324a3670a6b0e230c6a324cfb2774))
* **mapbox:** propertyFilter for selected vector data ([e3a3133](https://github.com/nextgis/nextgis_frontend/commit/e3a313318d2e662e387483c8bb99978064023c50))
* **mapbox:** right selected event order call ([b7b3fbd](https://github.com/nextgis/nextgis_frontend/commit/b7b3fbdfd2c11ddd13c688520096341e704f0212))
* **mapbox:** set transformRequest option only then map is loaded ([a490104](https://github.com/nextgis/nextgis_frontend/commit/a4901048c8ab63bf68a95f27cc822456501e48fe))
* **mapbox:** transformRequests hotfix ([9db5510](https://github.com/nextgis/nextgis_frontend/commit/9db55104482761fb605eeafaec1c6fd9d68f36d4))
* **mapbxo:** resolve geojson selection-filter conflict ([f81c689](https://github.com/nextgis/nextgis_frontend/commit/f81c6892a133633606390d91dfa9d232934ce836))
* **ngw-connector:** add export from router generated types ([724f6d5](https://github.com/nextgis/nextgis_frontend/commit/724f6d5ca5f9b6a7d0abff436eab2c9c051176fa))
* **ngw-connector:** clean cache on resource delete ([179c372](https://github.com/nextgis/nextgis_frontend/commit/179c372b8c2358d57e1ad93a1afa2c6496d2619e))
* **ngw-connector:** disable request params list convert to object ([ed2afc5](https://github.com/nextgis/nextgis_frontend/commit/ed2afc5c0c26d57220a86207578bb11c8bea2d94))
* **ngw-connector:** do not create new instance on same url and auth ([cf1a44e](https://github.com/nextgis/nextgis_frontend/commit/cf1a44ee0792f9102d7645fb1be1fc0ffdb54ef9))
* **ngw-connector:** do not throw error on node data load6 use promise reject ([5d772c8](https://github.com/nextgis/nextgis_frontend/commit/5d772c8a322941bddce89041ff98a4d4b7897821))
* **ngw-connector:** fixes to apiRequest cancel work ([40fee1a](https://github.com/nextgis/nextgis_frontend/commit/40fee1a96a389a0d617bd35b6140db4f4a097eb6)), closes [#6](https://github.com/nextgis/nextgis_frontend/issues/6)
* **ngw-connector:** get resource children resourceId zero check ([87a205d](https://github.com/nextgis/nextgis_frontend/commit/87a205da2f38f2f67041b70e18b496409d3d801b))
* **ngw-connector:** getResource cache when keyname ([4a2c0b1](https://github.com/nextgis/nextgis_frontend/commit/4a2c0b1bb91493e0dc47e5aa63aefe96e371dcfe))
* **ngw-connector:** getResourceByKeyname cache ([4f83a5a](https://github.com/nextgis/nextgis_frontend/commit/4f83a5abc4157c212f3c7a2163e81019589dc8f2))
* **ngw-connector:** improve compatibility with Node ([f92cdc1](https://github.com/nextgis/nextgis_frontend/commit/f92cdc15de50058dd21084062361d3e80ca586f8))
* **ngw-connector:** improve for node ([b683ad8](https://github.com/nextgis/nextgis_frontend/commit/b683ad8faab7ff11344a630bc27762cc798e02c3))
* **ngw-connector:** improve node/browser separation ([1e909f9](https://github.com/nextgis/nextgis_frontend/commit/1e909f9e490349a9e8968396d0543156fb329913))
* **ngw-connector:** make login on connect ([b28879a](https://github.com/nextgis/nextgis_frontend/commit/b28879a41b1b43cd78d5fda07d2096b2e25bc1fb))
* **ngw-connector:** node request write data for no POST mode ([c7cc7e9](https://github.com/nextgis/nextgis_frontend/commit/c7cc7e91b8b49bd71bf344b7ca81ef23adcae875))
* **ngw-connector:** remove caching for update put request ([429abbd](https://github.com/nextgis/nextgis_frontend/commit/429abbda30311f3b736c187534d4c7c7a83d6e55))
* **ngw-connector:** remove requestControl ([6c0f2c9](https://github.com/nextgis/nextgis_frontend/commit/6c0f2c9fb92f1fbfdb80328bae91c83214eddc18))
* **ngw-connector:** retunr undefined on empty apiRequest ([57bf52e](https://github.com/nextgis/nextgis_frontend/commit/57bf52e852fc6e3aad7f1653260b6fb01ea0810d))
* **ngw-connector:** update error response status code list ([7e7fcf2](https://github.com/nextgis/nextgis_frontend/commit/7e7fcf229cd7b62d308ac179421ab4c28cad2159))
* **ngw-connector:** use `this` in fabric method ([ec614d8](https://github.com/nextgis/nextgis_frontend/commit/ec614d8da48b5312b192e5623ae1379732e1348a))
* **ngw-connect:** properly abort request on cancel ([6dc8cd4](https://github.com/nextgis/nextgis_frontend/commit/6dc8cd43baa55280e2c8b8f38b806101f21f674b))
* **ngw-connect:** remove unnecessary console log ([01e63c1](https://github.com/nextgis/nextgis_frontend/commit/01e63c12c3877474aeebf2e945b86518ed4025f0))
* **ngw-kit:** check company_logo in settings ([7ddaeac](https://github.com/nextgis/nextgis_frontend/commit/7ddaeac056803fef6602c53ede9f60bc5a44666a))
* **ngw-kit:** clean layer adapter options ([9037855](https://github.com/nextgis/nextgis_frontend/commit/903785543e73d13649adb6edadade56c50864024))
* **ngw-kit:** create async adapter from parent resource ([3a5b1a0](https://github.com/nextgis/nextgis_frontend/commit/3a5b1a0d08fc2fd7e8f654d7070dbfb22063a72f))
* **ngw-kit:** createGeojsonAdapter propertiesFilter ([c053f3c](https://github.com/nextgis/nextgis_frontend/commit/c053f3c2c57bcf6919c2082c5c624c47ed1c4413))
* **ngw-kit:** do not load BBOX out of min-max zoom range ([e2b9e5e](https://github.com/nextgis/nextgis_frontend/commit/e2b9e5ee5257a3d0adc3143d22bc5bc7d489317b))
* **ngw-kit:** do not reassign getExtent for geojson layer ([efcb4c9](https://github.com/nextgis/nextgis_frontend/commit/efcb4c9ee767e78bc36628e4244516a23f18ef4a))
* **ngw-kit:** duplication of the server filter by the client ([1b19368](https://github.com/nextgis/nextgis_frontend/commit/1b1936814b70768b74f0cd6a94bdb6ce8980eddd))
* **ngw-kit:** editing for a new layer visibility standard ([2548eec](https://github.com/nextgis/nextgis_frontend/commit/2548eec48008a7b01efff4a8d9b6013b45a6abf9))
* **ngw-kit:** fetchNgwLayerItems client filter ([4d1e085](https://github.com/nextgis/nextgis_frontend/commit/4d1e0855ff4759d5415f7d6cadae6776f5efe3d6))
* **ngw-kit:** fix addNgwLayer resource options ([c51d446](https://github.com/nextgis/nextgis_frontend/commit/c51d4461db59d7f235e4356976172bf72f991465))
* **ngw-kit:** fix emppty identify geometry ([a833582](https://github.com/nextgis/nextgis_frontend/commit/a833582f4edd430891ad2c1417d98b889d15a6d2))
* **ngw-kit:** fix like and ilike filter requests ([3654c2b](https://github.com/nextgis/nextgis_frontend/commit/3654c2baa9bb90ab2ccfda75ce24fd4a5713d0c7))
* **ngw-kit:** getIdentifyItems multiple ([22cdd6f](https://github.com/nextgis/nextgis_frontend/commit/22cdd6f21ce649ef2dbae993c0ee374903c6a984))
* **ngw-kit:** inject item into the createRasterAdapter class factory ([5e0ecf8](https://github.com/nextgis/nextgis_frontend/commit/5e0ecf814237f912e08cc3be07f2484fb5b2118b))
* **ngw-kit:** insert headers into createOnFirstShowAdapter addLayer method ([e06ba86](https://github.com/nextgis/nextgis_frontend/commit/e06ba862811ccf4f0e66099130391cc765c09b3d))
* **ngw-kit:** make async onFirstShowAdapter hide and show methods ([95362a8](https://github.com/nextgis/nextgis_frontend/commit/95362a89085ecda4a6225cd58bc9347ff970fd81))
* **ngw-kit:** ngw webmap item childrensafe reverse ([056c9c7](https://github.com/nextgis/nextgis_frontend/commit/056c9c77d771976bbff13ec54da4a75138ec7302))
* **ngw-kit:** ngw webmap items layer order ([0c7028b](https://github.com/nextgis/nextgis_frontend/commit/0c7028b821121a54d82106000d21b1cac76d79f6))
* **ngw-kit:** ngw-webmap tree sublevel order ([11a12e7](https://github.com/nextgis/nextgis_frontend/commit/11a12e739640e0ca264088c14642f5b65c92f987))
* **ngw-kit:** NgwWebmapItem max min zoom calculate ([3a5ea03](https://github.com/nextgis/nextgis_frontend/commit/3a5ea039d196c2bb5138ebcd9ccdc0c576c1b036))
* **ngw-kit:** NgwWebmapLayerAdapter constuctor options ([7895f8f](https://github.com/nextgis/nextgis_frontend/commit/7895f8fcd4650fe8d7fa1c7db0600188d18cded4))
* **ngw-kit:** NgwWebMapLayerAdapter exent constrained ([f026ae8](https://github.com/nextgis/nextgis_frontend/commit/f026ae81fdd9fc6e8effc3a1cf04678040b1b73c))
* **ngw-kit:** no load date for geojson layer if data ([e527d3f](https://github.com/nextgis/nextgis_frontend/commit/e527d3f32e5540c2d5dba4444fa1b31879d61845))
* **ngw-kit:** not identify for not supported layer ([7c62528](https://github.com/nextgis/nextgis_frontend/commit/7c62528ea2cbadd78d39ad139e65a21a1ab67cae))
* **ngw-kit:** not stringify null on save ngw feature ([98af7a7](https://github.com/nextgis/nextgis_frontend/commit/98af7a7698a3d4e7a14977052fd0f45687b63642))
* **ngw-kit:** on first adapter wait while show layer ([4f7b217](https://github.com/nextgis/nextgis_frontend/commit/4f7b2178336a56bb0afdc40520d6871e9915641c))
* **ngw-kit:** order_by param ([8dfdf4a](https://github.com/nextgis/nextgis_frontend/commit/8dfdf4a73c2a6580950c560bfe5553bdfbcc30f7))
* **ngw-kit:** protect firstShowAdapter from multiple creation ([ec7d44a](https://github.com/nextgis/nextgis_frontend/commit/ec7d44ab90f753845076cc2cf0d7040325b18791))
* **ngw-kit:** remove async from NgwWebmapItem child add ([8667c88](https://github.com/nextgis/nextgis_frontend/commit/8667c88d8ca560444e5f09e497090ca5834fcf7b))
* **ngw-kit:** remove duplicates from a query with filter by ANY condition ([d3b1ab9](https://github.com/nextgis/nextgis_frontend/commit/d3b1ab9dbc8e7e3862a45ba3b9bdae0b0b9d715c))
* **ngw-kit:** remove forgotten log ([674ac9f](https://github.com/nextgis/nextgis_frontend/commit/674ac9f3478961800b83e764e72a15adc77ba2c0))
* **ngw-kit:** remove unresolved variable ([e202f9d](https://github.com/nextgis/nextgis_frontend/commit/e202f9df68c9ce71298d1d04b74c0a6625c02894))
* **ngw-kit:** resolve createGeoJsonAdapter options override II ([324da98](https://github.com/nextgis/nextgis_frontend/commit/324da983210ac023b8877abf3f7b3e92534e2141))
* **ngw-kit:** return raster_layer resource support ([2ea59da](https://github.com/nextgis/nextgis_frontend/commit/2ea59da25e1e80a3381c0553b452c71d80809fd9))
* **ngw-kit:** set correct options when add webmaplayeritem ([8de2484](https://github.com/nextgis/nextgis_frontend/commit/8de24843fce1bb936c5077f4928cd2c671d1df61))
* **ngw-kit:** set image adapter default nd param ([4f25fab](https://github.com/nextgis/nextgis_frontend/commit/4f25fabe27d7571fcd04d0cb1689a4e20c629ebc))
* **ngw-kit:** set NgwWebmap tree item property before layer load ([3b6a137](https://github.com/nextgis/nextgis_frontend/commit/3b6a137213a8478193078c1e88c781e83326f149))
* **ngw-kit:** show only one enabled webmap basemap ([100414f](https://github.com/nextgis/nextgis_frontend/commit/100414f3264d0995b86375a33d1898be31489939))
* **ngw-kit:** webmap item children ordering ([b4136f8](https://github.com/nextgis/nextgis_frontend/commit/b4136f839102319beb3a23f2b81da14195cffa23))
* **ngw-kit:** webmap iten async addLayer method ([2c24b3a](https://github.com/nextgis/nextgis_frontend/commit/2c24b3acf77643a394139a6eeff8a95173ea7c60))
* **ngw-kit:** webmapLayerItem options ([d12c301](https://github.com/nextgis/nextgis_frontend/commit/d12c301497c48403e5fb1d971976af420b055cb4))
* **ngw-kit:** WebmapLayerItem ordering ([ebc98c2](https://github.com/nextgis/nextgis_frontend/commit/ebc98c2134c8c2def041b02127c8c75a207322b4))
* **ngw-kit:** wms adapter layers options from adapterOptions ([5d06e3e](https://github.com/nextgis/nextgis_frontend/commit/5d06e3e17b2642679074b5b02468b926486fca4c))
* **ngw-map:** constructor options ([314072f](https://github.com/nextgis/nextgis_frontend/commit/314072f82d65606c7cde8cf1790e1db3bd8af150))
* **ngw-map:** constructor options for control ([7801315](https://github.com/nextgis/nextgis_frontend/commit/780131541a0b08113f2d838ed3aa8070bc0b10e6))
* **ngw-map:** correct ngw:select event data for raster layer ([1b3bfb0](https://github.com/nextgis/nextgis_frontend/commit/1b3bfb0a24b446bd518452555b1b1284e0340f02))
* **ngw-map:** identify order ([05152e5](https://github.com/nextgis/nextgis_frontend/commit/05152e5b1513a44576873c14350444a3a7b43a58))
* **ngw-map:** not block when error on add qms layer ([3b3a8c7](https://github.com/nextgis/nextgis_frontend/commit/3b3a8c76100808f2f70c51cb2fe8f17711de9031))
* **ngw-map:** return default map bounds ([77b497a](https://github.com/nextgis/nextgis_frontend/commit/77b497aca6f17b9e81e6deeffb8f29f1914e2e83))
* **ngw-ol:** container style ([9ff5caa](https://github.com/nextgis/nextgis_frontend/commit/9ff5caa4cea79d88224518ac85a859ed61827df7))
* **ngw-ol:** layer min-max zoom options ([c6751a0](https://github.com/nextgis/nextgis_frontend/commit/c6751a03f83ced3a1482f98115bdc43037b2ca57))
* **ngw-orm:** remove console log ([d97814b](https://github.com/nextgis/nextgis_frontend/commit/d97814b471cae24f41b6dd9c5043979bef8df3f9))
* **ngw-orm:** return sync resource ([9427524](https://github.com/nextgis/nextgis_frontend/commit/9427524894d4aa10d41cab59faea1017e236b08d))
* **ngw-orm:** vector resource geometry ([94587f5](https://github.com/nextgis/nextgis_frontend/commit/94587f5d8d477fe29d34aeb751842eb025db4202))
* **ngw-uploader:** correct imports and sandbox url ([2695c29](https://github.com/nextgis/nextgis_frontend/commit/2695c291ddce650a761195f97ce7bcbd58822688))
* **ngw-uploader:** fix createGroup helper method ([990f4bc](https://github.com/nextgis/nextgis_frontend/commit/990f4bcd48897a60e6c4940f81a3323d185248e1))
* **ngw-uploader:** fixUrlStr for tus uploader ([d9001f6](https://github.com/nextgis/nextgis_frontend/commit/d9001f6edea2b6a6326703362ae730ed039878ef))
* **ngw-uploader:** unification of resource createion options ([fd81307](https://github.com/nextgis/nextgis_frontend/commit/fd8130788e2ee4c4731e4bc59d26ec2e898570bf))
* **ngw-сщттусещк:** resource search query parent_id param ([f7dd32a](https://github.com/nextgis/nextgis_frontend/commit/f7dd32aa600eb7a608a81dd9adf6cd88defc3615))
* **ngw:** create async adapter for webmap ([4ef3d3e](https://github.com/nextgis/nextgis_frontend/commit/4ef3d3ec0d0c30da5ede1f8a0c03ef5a05413b19))
* **ngw:** get geojson request options ([26e3c9e](https://github.com/nextgis/nextgis_frontend/commit/26e3c9ea6a81e825db649b5ad429426c96ef7bd5))
* **ngw:** ngw webmap resource ordering ([f00e010](https://github.com/nextgis/nextgis_frontend/commit/f00e010bffaadb9db5f512c048ef83a6e271018f))
* **ngw:** return support for vector layer adapter ([97db806](https://github.com/nextgis/nextgis_frontend/commit/97db806649eb9fd5cfaf3b8c18186b121480a9d5))
* **nngw-kit:** resolve create geojson adapter options override ([c82403b](https://github.com/nextgis/nextgis_frontend/commit/c82403b2a9fb98ba75ec1e11e75b62cc605a19ca))
* **ol-map-adapter:** do not return nothing from poinermove cb ([ce53ec7](https://github.com/nextgis/nextgis_frontend/commit/ce53ec738ed33c478a9d2b6214c47e9aee36253b))
* **ol-map-adapter:** geojson adapter layer remove ([e9de53b](https://github.com/nextgis/nextgis_frontend/commit/e9de53b952fcfb237137e213b97dea99984f7810))
* **ol-map-adapter:** geojson adapter style function type detection ([29452d1](https://github.com/nextgis/nextgis_frontend/commit/29452d1389794bc188bcc5da9d32082065e6cb43))
* **ol-map-adapter:** geojson labelField only for string ([a0d5748](https://github.com/nextgis/nextgis_frontend/commit/a0d5748bfdeb92f5369f61a1c82afb9eedeb0d55))
* **ol-map-adapter:** label type for geojson adapter ([68aa157](https://github.com/nextgis/nextgis_frontend/commit/68aa1576da58663f43ca88a3d349476b141fd180))
* **ol-map-adapter:** repair unselect on second click ([9046322](https://github.com/nextgis/nextgis_frontend/commit/90463222f6df8b650a2512a70f44cd2692e13a7b))
* **ol:** css control fixes ([7ba4c05](https://github.com/nextgis/nextgis_frontend/commit/7ba4c05a7a592aaf7a8acc45ad24d8b40046218a))
* **ol:** geojson label null field ([32c2b23](https://github.com/nextgis/nextgis_frontend/commit/32c2b23bba4095ebf4c2a3a29960320d4e0d4388))
* **ol:** no vector layer label for undefined property ([37b8a7d](https://github.com/nextgis/nextgis_frontend/commit/37b8a7d632676dfa47eef0c5b9d772e5468788a2))
* **ol:** remove tileAdapter pixelratio option ([20403b7](https://github.com/nextgis/nextgis_frontend/commit/20403b755294a56f1cf6a26ffa336f69cb2b8704))
* **properties-filte:** allow any chars for `like` and `ilike` search ([5845943](https://github.com/nextgis/nextgis_frontend/commit/584594307301fd62603015bce08205840698758a))
* **properties-filter:** add field type check for like\ilike filter ([6f10344](https://github.com/nextgis/nextgis_frontend/commit/6f10344e3424cc14397fb69b4a61869c21ccf630))
* **properties-filter:** repair like and ilike operations ([e104088](https://github.com/nextgis/nextgis_frontend/commit/e10408807a0387df162806850e6b457cf5eedbda))
* provide support for map preclick event ([ad8d260](https://github.com/nextgis/nextgis_frontend/commit/ad8d260dcd49de8999e8f29adf1414ecb372636a)), closes [#8](https://github.com/nextgis/nextgis_frontend/issues/8)
* **qms-kit:** createQmsAdapter options ([6cc4a80](https://github.com/nextgis/nextgis_frontend/commit/6cc4a80dc4c2dc91aeae137dcd56dc3fa17a4553))
* **qms-kit:** mix layerAdapter class property ([831e731](https://github.com/nextgis/nextgis_frontend/commit/831e731c532e71962ae80aff7771963970d20341))
* **qms:** add createQmsAdapter options ([11e7450](https://github.com/nextgis/nextgis_frontend/commit/11e7450408eedc9d2fe54bd1492ebfdc60e2e8cd))
* remove require imports ([c227e90](https://github.com/nextgis/nextgis_frontend/commit/c227e9003e209ea88ed86bab2903fa88492083f4))
* rename Clipboard ([483689c](https://github.com/nextgis/nextgis_frontend/commit/483689c3275a40999e7dbc438f5c7fa5e56bc075))
* replace emitter.of by emitter.removeListener ([e31a4e0](https://github.com/nextgis/nextgis_frontend/commit/e31a4e09c0e414314e98c84caca9322e4e4f39a9))
* **util:** arrayCompare typecasting ([93b1b95](https://github.com/nextgis/nextgis_frontend/commit/93b1b95731aba4fface7d86909c80288b65b9afe))
* **utils:** applyMixin options on no replace ([10869d1](https://github.com/nextgis/nextgis_frontend/commit/10869d12d0834cfad5159b32b2b94ab00cc283ef))
* **utils:** fix objectDeepEqual function ([e2a88f9](https://github.com/nextgis/nextgis_frontend/commit/e2a88f98b5b5faebadb911ebedd22e7de3d89e98))
* **utils:** function name typos ([f581fe3](https://github.com/nextgis/nextgis_frontend/commit/f581fe3b51ddb22647e61d731a3982e7d3e0001a))
* **utils:** update applyMixins util to allow babel build ([97aea6d](https://github.com/nextgis/nextgis_frontend/commit/97aea6db46e5c7b4ba4eaa8f88dbb2118557d33a))
* **vue:** fix vue observable leaks ([7931934](https://github.com/nextgis/nextgis_frontend/commit/79319343e100d75903fa354956b923b5782c903a))
* **vue:** layer and control components ([ad53eee](https://github.com/nextgis/nextgis_frontend/commit/ad53eeeaf7fd45eb4b8c19535c185219c225b8d2))
* **vue:** NgwlayersList independent mode ([1b78bd6](https://github.com/nextgis/nextgis_frontend/commit/1b78bd6b1e800a599a5a6b66922c244457b2a773))
* **vue:** NgwLayersList selection event ([c00f830](https://github.com/nextgis/nextgis_frontend/commit/c00f830db0ae197d582e8fd2f476606b5b1d847c))
* **vue:** NgwlayersList visibility toggle ([f1317e9](https://github.com/nextgis/nextgis_frontend/commit/f1317e987011c2e214725385fae745138469f63e))
* **vue:** NgwLayersList webmap visibility ([8555dfe](https://github.com/nextgis/nextgis_frontend/commit/8555dfea4bd6ba76c0382ecdfe864aebfc35257c))
* **vue:** prop definition ([58efbeb](https://github.com/nextgis/nextgis_frontend/commit/58efbebad542bbddec4d614adcd7caa9e00fdcf8))
* **vue:** saveselection of webmap in NgwLayersList ([e840903](https://github.com/nextgis/nextgis_frontend/commit/e8409031585bda0d319314385cccd0b4878befdf))
* **vue:** selection for items with properties and tree ([9ab628a](https://github.com/nextgis/nextgis_frontend/commit/9ab628a70e67e22377242a02b73eef5758fd9d40))
* **vue:** set types for VueNgwMap adapter components ([d481f51](https://github.com/nextgis/nextgis_frontend/commit/d481f515e9e16d3c375d1c42fa9cee721042bbfe))
* **vuetify:** allow custom label slot for NgwLayersList ([17fc145](https://github.com/nextgis/nextgis_frontend/commit/17fc145a7d261564fc94c41487c1094e807cd354))
* **vuetify:** correction for set empty BasemapSelect text ([445c6a5](https://github.com/nextgis/nextgis_frontend/commit/445c6a571496ce936bffcb542d2f67b9580215da))
* **vuetify:** improve BaselayerSelect ([cc4a577](https://github.com/nextgis/nextgis_frontend/commit/cc4a5776975e0900d5ad3af0e8dd05db2c4ea807))
* **vuetify:** NgwLayersList init select ([001bbb4](https://github.com/nextgis/nextgis_frontend/commit/001bbb4ca10a2c78076f2a19ab9770b599870514))
* **vuetify:** NgwLayersList root item hide ([3eabbe4](https://github.com/nextgis/nextgis_frontend/commit/3eabbe4b35657cae6c59bff559ffc6671c47fb38))
* **vuetify:** NgwLayersList visibility for webmap root item ([7090cc1](https://github.com/nextgis/nextgis_frontend/commit/7090cc191581121d428c4393c1bac546903cc149))
* **vuetify:** pass $attrs from parent ([2d36966](https://github.com/nextgis/nextgis_frontend/commit/2d369664ab1eff9d6999ca2660b574891a3795ae))
* **vuetify:** update items on init ([78298ef](https://github.com/nextgis/nextgis_frontend/commit/78298efbb68da09ba644d4bcb00d09b47bc4a6ac))
* **vue:** VueNgwLeaflet default icons for FF ([a6b5a11](https://github.com/nextgis/nextgis_frontend/commit/a6b5a111a39e7b919be47af0b1daf58a4a00a792))
* **webmap:** add check for fitBounds extent ([fcc3060](https://github.com/nextgis/nextgis_frontend/commit/fcc30604f787d7ada7561904d18a5a83c440777a))
* **webmap:** add check for layer exist on properties filter ([47c5f3e](https://github.com/nextgis/nextgis_frontend/commit/47c5f3e28a6dd32151e6a83051f4261eed98b884))
* **webmap:** addLayer adapter options set ([e2ac2a9](https://github.com/nextgis/nextgis_frontend/commit/e2ac2a96b9eecd7ff56edf362c0caf09fbc87300))
* **webmap:** constructor options; move controls options from ngw to webmap ([10ad07e](https://github.com/nextgis/nextgis_frontend/commit/10ad07ed1342dd3a1301e4c48255e16d65751c0d))
* **webmap:** disable experimental left and right control positions ([0b68996](https://github.com/nextgis/nextgis_frontend/commit/0b68996d8848f6b96470569d16812ab773b6f7e2))
* **webmap:** editing for new layer visibility standard ([2dcd9e0](https://github.com/nextgis/nextgis_frontend/commit/2dcd9e0e98b3db8414aad2f6bc15b36acf9401f7))
* **webmap:** get layers method only string keys ([631a684](https://github.com/nextgis/nextgis_frontend/commit/631a68428b544f64e68d7727a709bb6bebc9afb1))
* **webmap:** hide the rest when base layer showing ([152b7ac](https://github.com/nextgis/nextgis_frontend/commit/152b7ac0e8addac9b73ced4afc3d6ac0e0b09d35))
* **webmap:** layer upadate is async ([4e98a13](https://github.com/nextgis/nextgis_frontend/commit/4e98a13ab75f655544512e79ec3c7eafee872b91))
* **webmap:** not use ordering for layer id ([fe07755](https://github.com/nextgis/nextgis_frontend/commit/fe07755e0ac4defa03512dc78960aae4bca4e152))
* **webmap:** remove addLayer dublicate id ([57cbf6a](https://github.com/nextgis/nextgis_frontend/commit/57cbf6ac1fc16ef4e940943f3e91c512c97c5b31))
* **webmap:** set zero zoom ([e53a770](https://github.com/nextgis/nextgis_frontend/commit/e53a7701b206f351e9e14479f0580e6f07a0c797))
* **webmap:** toggle layer visibility ([51fdb53](https://github.com/nextgis/nextgis_frontend/commit/51fdb532a782ed3ea68d8809cb1b1636c8365bd0))
* **webmap:** webmap constructor options ([81b53ee](https://github.com/nextgis/nextgis_frontend/commit/81b53ee68e1d0f3b945038c718e999d0f5cfe15c))
* **webmap:** ZoomState may be only integer ([03cb7ed](https://github.com/nextgis/nextgis_frontend/commit/03cb7ed5c057afec63441acff8c6a8926e6b29cc))


### Build System

* qms-kit to rollup ([9fdc1f8](https://github.com/nextgis/nextgis_frontend/commit/9fdc1f8155aea86e7ddc1d2b2d078c21391ca803))
* wepmap to rollup ([8b27550](https://github.com/nextgis/nextgis_frontend/commit/8b27550fc396a032d637996d43679362baa2d0c4))


### chore

* build; eslint ([f9a736e](https://github.com/nextgis/nextgis_frontend/commit/f9a736ef43d07f295a9c63015ce745416584bd25))
* **vue-ngw-map:** update dependencies ([7100009](https://github.com/nextgis/nextgis_frontend/commit/71000090d5745b8ef28409f3001edb5c6d359081))


### Code Refactoring

* change WebMap and NgwMap constructor options ([dcd03e2](https://github.com/nextgis/nextgis_frontend/commit/dcd03e29f349ea632f791ac10c2dfa5d3f379b80))
* **ngw-kit:** naming ([53a80b7](https://github.com/nextgis/nextgis_frontend/commit/53a80b742c0462f744fc0884d1499a09b51f2b18))
* rename layerAdapter baseLayer option to baselayer ([e5428f1](https://github.com/nextgis/nextgis_frontend/commit/e5428f1f5bc6148ffb3c933a6ac96a4b373b6a02))
* **utils:** update geom utils ([caebd68](https://github.com/nextgis/nextgis_frontend/commit/caebd68833967eeb23f78c35bdaa3c83bdf7442d))
* **webmap:** change default paint ([8baa408](https://github.com/nextgis/nextgis_frontend/commit/8baa4081314a4024d32b01396dab0b9e0ec4684e))


### Documentation

* update changelog ([5cccc1e](https://github.com/nextgis/nextgis_frontend/commit/5cccc1eca223a8009ff76b323bd7740652f85f0e))


### Features

* add BBOX+ strategy; extends options for setView ([d7db9a6](https://github.com/nextgis/nextgis_frontend/commit/d7db9a619b702c78bbfe939233972a57923f46ac))
* add get default controls function ([7301599](https://github.com/nextgis/nextgis_frontend/commit/7301599f515684544944dad7c17031cde38433af))
* add getExtent method for all mapAdapters GeoJsonLayerAdapter ([d5d90ef](https://github.com/nextgis/nextgis_frontend/commit/d5d90ef9c758ebd8195bbaa1e50d6fe5fbe36c15))
* add library `@nextgis/paint` ([e7079c9](https://github.com/nextgis/nextgis_frontend/commit/e7079c9e231cafba634a3a6fa3efc448b4525f75))
* add library `@nextgis/properties-filter` ([5f874e8](https://github.com/nextgis/nextgis_frontend/commit/5f874e8d2a28bf873e61273bcf55ae29e60e16d0))
* add library cancelable-promise ([7a0d99f](https://github.com/nextgis/nextgis_frontend/commit/7a0d99f7ae874c058068141e8a8634032004195f))
* add nativeOptions for alladdLayer adapter methods ([74645a1](https://github.com/nextgis/nextgis_frontend/commit/74645a13ce2fe9fbeaa73c76465d834129e73ce3))
* add new library `ControlContainer` ([db89d97](https://github.com/nextgis/nextgis_frontend/commit/db89d974a4548c84b311b8e5f2517115511ed03d))
* add new library `progress` ([a9fe285](https://github.com/nextgis/nextgis_frontend/commit/a9fe2856dc3526d0085b63f36e049cfa8a09b4c0))
* add react-ngw-leaflet library ([3166781](https://github.com/nextgis/nextgis_frontend/commit/3166781577e23a18b531898f847e6fab444959a3))
* add setViewDelay options to control map update ([7a06377](https://github.com/nextgis/nextgis_frontend/commit/7a06377c556975b51f828d8c823195aa727dfe88))
* add WmsLayerAdapter ([3b5bf17](https://github.com/nextgis/nextgis_frontend/commit/3b5bf17bb2f699683d9b726a112f50b432859e4e))
* **area:** add new Area package ([2062f17](https://github.com/nextgis/nextgis_frontend/commit/2062f179fd8cbb5f75a6c8f78e440444f424ada8))
* **cache:** add array to match options deep compare ([a8c773f](https://github.com/nextgis/nextgis_frontend/commit/a8c773f3f3b55470c6dbd46040e5203ab8ba7816))
* **cache:** add namespaces support ([8e7498b](https://github.com/nextgis/nextgis_frontend/commit/8e7498bf12685b1226c2d8daa033471e6e74a4b1))
* **cache:** new package to cache key value with async ability ([3606d7e](https://github.com/nextgis/nextgis_frontend/commit/3606d7ea891e60e2993823bde8bf8f37ce76e383))
* **cancelable-promise:** add control GetOrCreateDecorator ([55fff86](https://github.com/nextgis/nextgis_frontend/commit/55fff86aa24460b6a2dabe65f76da592c47aa0b8))
* **cancelable-promise:** add timeout ([430bd04](https://github.com/nextgis/nextgis_frontend/commit/430bd044cb44b47723ca105779c1e78a436774a2))
* **cancelable-promise:** create abort control ([e5f8c8a](https://github.com/nextgis/nextgis_frontend/commit/e5f8c8a54ab71bc10f17335511abb97fe1c4ae1f))
* **cancelable-promise:** throw CancelError instead of onCancel callback ([0da1cc9](https://github.com/nextgis/nextgis_frontend/commit/0da1cc98645ec337bd9a869730991c7635e341af))
* **cancelable-promise:** шьзкщму PromisesControl ([8c1d3ce](https://github.com/nextgis/nextgis_frontend/commit/8c1d3cea59960d959044882f27f3adc68e63742d))
* **casium:** zoomIn and zoomOut onground control ([f0e7916](https://github.com/nextgis/nextgis_frontend/commit/f0e7916132ced974b12198b94a67c025e66ded7b))
* **cesium-map-adapter:** add geojson adapter getExtent method ([3c7aa80](https://github.com/nextgis/nextgis_frontend/commit/3c7aa807e7e519ffd65573968533152a5161412a))
* **cesium-map-adapter:** add map click event ([d3a2050](https://github.com/nextgis/nextgis_frontend/commit/d3a205014436fe89f8036afa00d20af44b2421d5))
* **cesium-map-adapter:** add point cloud sharing to  tileset3d adater ([6c523a6](https://github.com/nextgis/nextgis_frontend/commit/6c523a680cccc84acd72cbdc2e2fa3370573f7e5))
* **cesium-map-adapter:** add subdomains for TileAdapter ([c13f4d1](https://github.com/nextgis/nextgis_frontend/commit/c13f4d193313cfc6fc59f7b84193f182445aeaaf))
* **cesium-map-adapter:** add watchTerrainChange geojson option ([93de673](https://github.com/nextgis/nextgis_frontend/commit/93de6738cab97dd7299b04f9a78bafa1a3a5dc6a))
* **cesium-map-adapter:** remove camera inertion ([d30c05f](https://github.com/nextgis/nextgis_frontend/commit/d30c05f355cc8f47feded90486f0b63bd07682b2))
* **cesium:** add heightOffset geojson option ([53b1a5b](https://github.com/nextgis/nextgis_frontend/commit/53b1a5b8f118c46ea5921f1262e453c35606349e))
* **cesium:** add mapAdapter listeners and getBounds method ([de74e02](https://github.com/nextgis/nextgis_frontend/commit/de74e025c72a5c1d90c779fb431e252d7602a4f3))
* **cesium:** add maximumScreenSpaceError option for tilset3d adapter ([e35d282](https://github.com/nextgis/nextgis_frontend/commit/e35d2820614a6c5603858aa06698774d83b7f0eb))
* **cesium:** add scale and rotate for 3d model adapter ([2cac285](https://github.com/nextgis/nextgis_frontend/commit/2cac285e66ab67bcca8fdc9494e8fb8caf6d7490))
* **cesium:** add Tileset3dAdapter ([08ce606](https://github.com/nextgis/nextgis_frontend/commit/08ce606cb09437cdf0ccd3de8bd8134af5649a4b))
* **cesium:** add tilset3d adapter paint options ([26ce884](https://github.com/nextgis/nextgis_frontend/commit/26ce884c5fda26bfafcddb9df098b328967b74c4))
* **cesium:** change default screenSpaceError value ([2f03a35](https://github.com/nextgis/nextgis_frontend/commit/2f03a351c426b5f267d4e6b678279184fbc15ab6))
* **cesium:** change layers height on terrain change ([3c257e9](https://github.com/nextgis/nextgis_frontend/commit/3c257e939082165bf32ff5aa5f46a6b873d8f664))
* **cesium:** extrude3d paint option ([bfa3518](https://github.com/nextgis/nextgis_frontend/commit/bfa3518f3c661c44ca8755ef435f66c76b03622c))
* **cesium:** fitBounds up tp terrain ([08abf2e](https://github.com/nextgis/nextgis_frontend/commit/08abf2ebe6e90b795737369700415b784e731fe8))
* **cesium:** geojson adapter paint ([22211e0](https://github.com/nextgis/nextgis_frontend/commit/22211e0f1e303452de9a1e3286fc8144062d7d5f))
* **cesium:** get extent of tileset3D ([a40cd75](https://github.com/nextgis/nextgis_frontend/commit/a40cd75b8d0da78bbad211d1964186244ba57979))
* **cesium:** implement getCenter ([4d88345](https://github.com/nextgis/nextgis_frontend/commit/4d883458b88ec1736deef624730bc13d4ec423a1))
* **cesium:** pin paint implementation for geojson layer ([62f50a6](https://github.com/nextgis/nextgis_frontend/commit/62f50a6004388b45e3f620a46ad082fe45aaeea3))
* **cesium:** set custom logo ([4792cd7](https://github.com/nextgis/nextgis_frontend/commit/4792cd747d4111a22526dab8864eb559ab54f19f))
* **cesium:** set scene view from new adapter option ([82d12de](https://github.com/nextgis/nextgis_frontend/commit/82d12de71ea47cbbc71ba10ab8743ca487be144b))
* **cesium:** skipLevelOfDetail by default ([1d12b87](https://github.com/nextgis/nextgis_frontend/commit/1d12b8736ed11710f7f81a0a896194d87ce35ad2))
* **cesium:** tilset 3d adapter height options ([9588160](https://github.com/nextgis/nextgis_frontend/commit/9588160423f33c09611ca61e67ecdcd10e0c087c))
* **cesium:** update layer and map adapter ([8539d15](https://github.com/nextgis/nextgis_frontend/commit/8539d15a9f34cb765380b306b7bcc01e676336ea))
* **clipboard:** on static copy return operation status ([d09698b](https://github.com/nextgis/nextgis_frontend/commit/d09698b6c6e23a24c5b2be7a27882eb57b207d58))
* **control:** add universal zoom control ([6941bb5](https://github.com/nextgis/nextgis_frontend/commit/6941bb5fdd290b788d819f0c64acdaa63d561d8b))
* **demo:** add new example for simple resource table ([af1cc68](https://github.com/nextgis/nextgis_frontend/commit/af1cc68c7668b968c8b2600ae9b737d09b18f4d4))
* **demo:** add search for left sidebar ([714aa18](https://github.com/nextgis/nextgis_frontend/commit/714aa188332f1c92d3fead83019f8d1aaade0c7e))
* **dom:** add new options o loadScript function ([927155a](https://github.com/nextgis/nextgis_frontend/commit/927155a89dd0a886631684a8b44ff466cac8b154))
* eslint no-dupe off; object utils; propertiesFilter generic ([e0678f0](https://github.com/nextgis/nextgis_frontend/commit/e0678f04ac73c1e8204b089fbc2443eb5892d80a))
* **eslint:** add prettier rules ([99dd6f7](https://github.com/nextgis/nextgis_frontend/commit/99dd6f7bd20956e104021567b1d19e2c3ab2d310))
* **example:** new ngw_layer_properties_filter example ([a64ff34](https://github.com/nextgis/nextgis_frontend/commit/a64ff340e161b82fc7adf6128b972c22ef3724f2))
* **geocoder:** add new geocoder package ([55c269b](https://github.com/nextgis/nextgis_frontend/commit/55c269b0a05f8e1cfb45227126b2a9c9c2e90f5d))
* **geocoder:** index for all result items ([15d3dac](https://github.com/nextgis/nextgis_frontend/commit/15d3dacc3e21897c038cb2feccd96a220e6aec26))
* handle vector layer mouse over and out events ([82700e2](https://github.com/nextgis/nextgis_frontend/commit/82700e2e9fddd85a4282126a6c8b917a6f29d9ca))
* **icons:** make ability ro use custom svg ([18b588b](https://github.com/nextgis/nextgis_frontend/commit/18b588bcc71c1f52469ec820c3b70989fa053eec))
* improve geojson adapter multiselect ([57cb926](https://github.com/nextgis/nextgis_frontend/commit/57cb9268d8b8ad6878feb950dbd53c41941311b9))
* improve popup, add new options, ol support ([c0da880](https://github.com/nextgis/nextgis_frontend/commit/c0da8801931c3db3b860f0f06f4ac2dc16668faf))
* **item:** add @nextgis/tree dependency ([e74dd5f](https://github.com/nextgis/nextgis_frontend/commit/e74dd5f698901b65e1af958cda371e7e787245e9))
* **leaflet-map-adapter:** add position to vector adapter layers definition ([3a20a8c](https://github.com/nextgis/nextgis_frontend/commit/3a20a8c2bedbd953e7e29446e1acf28a5ce68a4d))
* **leaflet-map-adapter:** change geojson layer opacity ([b0a02c7](https://github.com/nextgis/nextgis_frontend/commit/b0a02c7725999d54cb23081d7181df88d12ebca7))
* **leaflet-map-adapter:** label redraw on map position change ([9d9de43](https://github.com/nextgis/nextgis_frontend/commit/9d9de43e4683d11e67d561a5a9fd071e986c3b06))
* **leaflet-map-adapter:** setMinZoom on maxExtent ([c539bf2](https://github.com/nextgis/nextgis_frontend/commit/c539bf2b52098dffdc8d4eea4c6048eead2158a7))
* **logging:** add logging package ([e51431e](https://github.com/nextgis/nextgis_frontend/commit/e51431e5d507f25ae4aecf49a43c8b8d8ca527c6))
* **logging:** add new options ([7b36a28](https://github.com/nextgis/nextgis_frontend/commit/7b36a287249342566bdcaeae976e0309d1976cc6))
* **mapbox-gl-js:** improve popup ([a1a5506](https://github.com/nextgis/nextgis_frontend/commit/a1a5506090188c2a63e6b165be6494f8a5014db4))
* **mapbox-map-adapter:** GeoJson layer label workaround ([836cc44](https://github.com/nextgis/nextgis_frontend/commit/836cc44c43ee55cdc9270ff944a322382ae631eb))
* **mapbox-map-adapter:** MVT match paint ([441d857](https://github.com/nextgis/nextgis_frontend/commit/441d8575d135cbb3ff2ca3bc48a87a90460d3ce5))
* **mapbox-map-adapter:** set opacity with native paint ([6f4ac72](https://github.com/nextgis/nextgis_frontend/commit/6f4ac72538088445bd5fb0a10f059eddb76cada1))
* **mapbox-map-adapter:** upgrade maplibre to 2.x.x ([3af3634](https://github.com/nextgis/nextgis_frontend/commit/3af3634bea3b7082cfffdec5917cf91917ddcbde))
* **mapbox-map-adapter:** use direct mapAdapteOptions style ([66f84bb](https://github.com/nextgis/nextgis_frontend/commit/66f84bb38229fa69ee9870aba75092fbe1db8c3d))
* **mapboxgl-map-adapter:** add popup for selected feature ([0e1739f](https://github.com/nextgis/nextgis_frontend/commit/0e1739f693a68f7046abaa18c452bda56609da8a))
* **mapboxgl-map-adapter:** add setLayerOpacity methods ([5f4d0cc](https://github.com/nextgis/nextgis_frontend/commit/5f4d0ccb193abb62d8a8b90b3c6afde78be924b0))
* **mapboxgl-map-adapter:** implement labelOnHover option ([0093860](https://github.com/nextgis/nextgis_frontend/commit/0093860be24edb80e2c25c77aabecf3c1dbf7688))
* **mapboxgl-map-adapter:** label on hover improve ([b93786b](https://github.com/nextgis/nextgis_frontend/commit/b93786b8d3d2ae35f0197b723af9a648ba2b1b84))
* **mapboxgl-map-adapter:** set maxBounds init map option ([e1ea779](https://github.com/nextgis/nextgis_frontend/commit/e1ea779ce3481ec71845125df8f079fd54df151b))
* **mapobxgl-map-adapter:** improve map initializing ([10ff03d](https://github.com/nextgis/nextgis_frontend/commit/10ff03d44b22137112848f42e67acde8c113d9c1))
* move getIdentifyRadius from ngw-map to utils package ([5976907](https://github.com/nextgis/nextgis_frontend/commit/5976907003adf0514004c4ae8c72dbeaf02d7e9a))
* new @nextgis/dom library ([1cf0044](https://github.com/nextgis/nextgis_frontend/commit/1cf004410146a6232e36beb0c72ed51ba7592c3b))
* **nge-kit:** add uploadFeatureAttachment util ([f0c2d5e](https://github.com/nextgis/nextgis_frontend/commit/f0c2d5eebc3a73277b25fd4af21501f8744ef8a3)), closes [#CU-m356](https://github.com/nextgis/nextgis_frontend/issues/CU-m356)
* **nglog:** add eachLog option ([491acca](https://github.com/nextgis/nextgis_frontend/commit/491accaac8b780c0f1ca49235af6a39084cfa22b))
* **nglog:** add session and duration fields ([479d1d1](https://github.com/nextgis/nextgis_frontend/commit/479d1d168363dc562afdd538cb935484760dd234))
* **ngw-connector:** add abort signal to request options ([fbc0edd](https://github.com/nextgis/nextgis_frontend/commit/fbc0eddb48020c256c415d3bedd4aadf2bf4f7d3))
* **ngw-connector:** add check for 403 ngw error ([22627ea](https://github.com/nextgis/nextgis_frontend/commit/22627ea0f8e2c3f169bf3d83956f1aa525179488))
* **ngw-connector:** add getResourceIdOrError method ([f2fc194](https://github.com/nextgis/nextgis_frontend/commit/f2fc1948cca16ab6015ff2ffbec4ae043a9b9959))
* **ngw-connector:** add item_extent interface ([1ce3dfe](https://github.com/nextgis/nextgis_frontend/commit/1ce3dfe43c70ed8115edb68f21fea0a0d81c1ac8))
* **ngw-connector:** add recursive option to getChildrenOf ([7904dba](https://github.com/nextgis/nextgis_frontend/commit/7904dba7b094ee09672643aa23bd7ae0fc4f6428))
* **ngw-connector:** add request transform method ([7e86ea4](https://github.com/nextgis/nextgis_frontend/commit/7e86ea4bb0a2ccf94cef84587eb48706bf83bc60))
* **ngw-connector:** add static create method ([6d67857](https://github.com/nextgis/nextgis_frontend/commit/6d67857e018d28cf3b7efda4ea8890d253d07b44))
* **ngw-connector:** disable transfer-encoding for node requests ([d68e5f2](https://github.com/nextgis/nextgis_frontend/commit/d68e5f2bedb986c827367ce99afdeb5bd1a97778))
* **ngw-connector:** disable transfer-encoding for node requests II ([aa3baa4](https://github.com/nextgis/nextgis_frontend/commit/aa3baa451989e47820adf07d67a771967688687b))
* **ngw-connector:** get already created connector by url only ([977a4d6](https://github.com/nextgis/nextgis_frontend/commit/977a4d6060206ad6ce9f78efa3353468889ea1bc))
* **ngw-connector:** handle network error ([99a702c](https://github.com/nextgis/nextgis_frontend/commit/99a702c562d57c3d5e231dae7204a4b0dac5db78))
* **ngw-connector:** make library polymorphic for both node and browser ([643510a](https://github.com/nextgis/nextgis_frontend/commit/643510ab4b3ec0cdb18123091d34f621e2cdc574))
* **ngw-connector:** more improvement for Node ([4c673ef](https://github.com/nextgis/nextgis_frontend/commit/4c673ef1723211f7bf9af02850f4f8299a6985f4))
* **ngw-connector:** new abort methods ([dadb1b1](https://github.com/nextgis/nextgis_frontend/commit/dadb1b18bc49a61d9bddb7e8476c2007fc6c8db6))
* **ngw-connector:** new getResourceBy method ([3014d39](https://github.com/nextgis/nextgis_frontend/commit/3014d396d9e35d05b6e5587b7fe444bb3b772269))
* **ngw-connector:** new query option for response cache ([56e18f2](https://github.com/nextgis/nextgis_frontend/commit/56e18f2a68a464df43a7c55eb69d6aaf28eae5ca))
* **ngw-connector:** remove login logic from getUserInfo ([1608e2c](https://github.com/nextgis/nextgis_frontend/commit/1608e2cd652d4d92d0602c5345160b1f2b392596))
* **ngw-connector:** upgrade router type definition ([261e148](https://github.com/nextgis/nextgis_frontend/commit/261e1484d6a18264834fc5172a4299ab7e841813))
* **ngw-kit:** add ability to render multilayers image adapter ([3376f82](https://github.com/nextgis/nextgis_frontend/commit/3376f82f2c91399495baa05c1a799e5e8e82fe43))
* **ngw-kit:** add addLayerOptionsPriority for createGeoJsonAdapter ([7498e3d](https://github.com/nextgis/nextgis_frontend/commit/7498e3df0849f0f7958f74194e04149569d70ba3))
* **ngw-kit:** add baselayers from webmap; vuetify BaseLayerSelect ([e060be1](https://github.com/nextgis/nextgis_frontend/commit/e060be1e47750362032cffc0a41d81d20cdb4cd5))
* **ngw-kit:** add bbox strategy for large vector layer ([8ac9e8c](https://github.com/nextgis/nextgis_frontend/commit/8ac9e8c245431062aade39a0576e4e56f50c78f7))
* **ngw-kit:** add bbox strategy layer preupdate event ([344ab06](https://github.com/nextgis/nextgis_frontend/commit/344ab06726f90d0ace6b02e005100b150ebe1413))
* **ngw-kit:** add BBOX+ strategy ([c665a9f](https://github.com/nextgis/nextgis_frontend/commit/c665a9fcc2264678543f6a20a5db3c90ccfaad31))
* **ngw-kit:** add datetime ngw formatter ([a3bb90e](https://github.com/nextgis/nextgis_frontend/commit/a3bb90ef52da17f8d7110b811b0efa72b0941e60))
* **ngw-kit:** add feature request extensions param ([a0e6376](https://github.com/nextgis/nextgis_frontend/commit/a0e63766e8e32f4ebc7d2c61b6ed3fccb1fa71d2))
* **ngw-kit:** add feature request srs param ([5261a89](https://github.com/nextgis/nextgis_frontend/commit/5261a891fca25999d31a7fd7ae6af2f8b01b551c))
* **ngw-kit:** add feature to getIdentifyItems ([e512ee7](https://github.com/nextgis/nextgis_frontend/commit/e512ee7dae4b09f5e44932e5cb1be07a50f1931b))
* **ngw-kit:** add fetchNgwLayerItems option to disable clietn filter ([e3dd5f3](https://github.com/nextgis/nextgis_frontend/commit/e3dd5f3a04e9021c80b509f037ba1266b80721a3))
* **ngw-kit:** add identify item for speedup ngw selection ([3bd8626](https://github.com/nextgis/nextgis_frontend/commit/3bd86264d1ae7712eb39f377b02c60daf5f070dd))
* **ngw-kit:** add new selectNgwLayerDistinct util ([3eccc4b](https://github.com/nextgis/nextgis_frontend/commit/3eccc4bad51687271b8483595e7b4a9855aa0739))
* **ngw-kit:** add ngw basemap suppor for url ([6a9c7da](https://github.com/nextgis/nextgis_frontend/commit/6a9c7daa4ff690eee095da956503ac6154e5ff5a))
* **ngw-kit:** add NgwKit.utils.getCompanyLogo method ([348beb6](https://github.com/nextgis/nextgis_frontend/commit/348beb6419166726edb2854acfb303411e28d0c9))
* **ngw-kit:** add parse date from ngw feature and store util ([c50201f](https://github.com/nextgis/nextgis_frontend/commit/c50201f9f892cb5895fcab6ee1d6133993a61543))
* **ngw-kit:** add polygon intersection identify util ([439cf4a](https://github.com/nextgis/nextgis_frontend/commit/439cf4a213314d2e1c6479a99d67b939e6742ef3))
* **ngw-kit:** add postgis_layer cls adapter ([aa0233c](https://github.com/nextgis/nextgis_frontend/commit/aa0233c69bc94593e1e632463b78f68a87b8d37e))
* **ngw-kit:** add tileNoData ngw adapter option ([eef8b87](https://github.com/nextgis/nextgis_frontend/commit/eef8b878dca035754e73c90fabea12c4dc4639e5))
* **ngw-kit:** add tmsclient_layer adapter class support ([fced84c](https://github.com/nextgis/nextgis_frontend/commit/fced84cb059a9e3d1c52c9cc0812b477a254bd9c))
* **ngw-kit:** add toGeojson in ngw layer item response ([9ca7349](https://github.com/nextgis/nextgis_frontend/commit/9ca734951c7e6fdfe2a231b97d3aa19fc660289a))
* **ngw-kit:** add useBasemap NgwWebmaplayerAdapter option ([9c31fe5](https://github.com/nextgis/nextgis_frontend/commit/9c31fe5fd10f158ae6cb361e3c5c60b968f3014f))
* **ngw-kit:** add webmap item method to cotrol item children order ([f40f729](https://github.com/nextgis/nextgis_frontend/commit/f40f7299d89cafb441716c45dd4649991ccc59a2))
* **ngw-kit:** calculate group NgwWebMapItem init visibility ([4641ae6](https://github.com/nextgis/nextgis_frontend/commit/4641ae6eb2650439650c7f5fd2b5f47581821591))
* **ngw-kit:** default WebmapLayerAdapter basemap ([96d56d0](https://github.com/nextgis/nextgis_frontend/commit/96d56d0ee0cab7873d09c8cc012ac10b9484984f))
* **ngw-kit:** disable api clien filter without any case ([49872bd](https://github.com/nextgis/nextgis_frontend/commit/49872bdcf3d4a0c51c370be51072f2964403ff38))
* **ngw-kit:** disable default map maxBounds whole world ([af1334d](https://github.com/nextgis/nextgis_frontend/commit/af1334d44b8bd3ebb4a66f0ddf5d27e99a6ce6bb))
* **ngw-kit:** duplication of the server filter by the client ([7c6af59](https://github.com/nextgis/nextgis_frontend/commit/7c6af59e48a477b5ed67392d4cbaa282a9c6825c))
* **ngw-kit:** export createPopupContent util ([d72c9f3](https://github.com/nextgis/nextgis_frontend/commit/d72c9f36873bc217867dc64f45c53b5227e55980))
* **ngw-kit:** export getImageAdapterOptions method ([97135fe](https://github.com/nextgis/nextgis_frontend/commit/97135fe1301d91982f67075a6e7a7913ca04e7d9))
* **ngw-kit:** extensibility increased ([19869de](https://github.com/nextgis/nextgis_frontend/commit/19869de87b61f0c28586d8be560b95ca3f783f06))
* **ngw-kit:** features request cache option ([a8c5a8a](https://github.com/nextgis/nextgis_frontend/commit/a8c5a8a17eb149d3d8e9f02ca08ba9d848f9fde1))
* **ngw-kit:** handle Infinity in fetchNgwItems query limit param ([3997c88](https://github.com/nextgis/nextgis_frontend/commit/3997c8823cf9cd7d2489ec7f4c8925c7e77b066e))
* **ngw-kit:** id fields as number for client filter ([cb4afc0](https://github.com/nextgis/nextgis_frontend/commit/cb4afc0f3795aabb68bea6f4dbfe4126989e5f70))
* **ngw-kit:** improve createOnFirstShowAdapter ([ac63cae](https://github.com/nextgis/nextgis_frontend/commit/ac63cae206a9bc4bd71a19772baef168c6d8c82b))
* **ngw-kit:** log to get item extensions if not request param set ([3e4b31c](https://github.com/nextgis/nextgis_frontend/commit/3e4b31cae4e5c8a036c427cc1fd18b053bdf1a6a))
* **ngw-kit:** make create basemap layer adapter universal ([182da50](https://github.com/nextgis/nextgis_frontend/commit/182da506f649a86c425a30db649fb49efa76e4d9))
* **ngw-kit:** new addNgwLayer resource option for keyname or resourceId ([c7826dd](https://github.com/nextgis/nextgis_frontend/commit/c7826dd658eb18656f9802a12d5c3c4d5e19f000))
* **ngw-kit:** new approach to extend adapters for any resource classes ([21e5385](https://github.com/nextgis/nextgis_frontend/commit/21e538538e4480baf6d8293158bd2cacdd235478))
* **ngw-kit:** ngw error handling ([87625ef](https://github.com/nextgis/nextgis_frontend/commit/87625ef94c5741d04a3661d60ff6573a7ef8cc84))
* **ngw-kit:** ngw webmap item bookmarks handler ([3084cea](https://github.com/nextgis/nextgis_frontend/commit/3084cea63f8093683e4ed165b43641484091884e))
* **ngw-kit:** ngwwebmap item toggle on zoom layer range ([4c64a8c](https://github.com/nextgis/nextgis_frontend/commit/4c64a8c15deb3f73a3f948610d06b3877f9577ab))
* **ngw-kit:** NgwWebmapItem opacity ([30878c6](https://github.com/nextgis/nextgis_frontend/commit/30878c6a02e83ab68f00af765b07cf156d612002))
* **ngw-kit:** prepare datetime fields to ngw ([8b359c8](https://github.com/nextgis/nextgis_frontend/commit/8b359c830aef4c3205f4f419742f2b68344bb5ec))
* **ngw-kit:** update feature request params ([98fddef](https://github.com/nextgis/nextgis_frontend/commit/98fddef5f83931013d511166ce567a669f41d30f))
* **ngw-kit:** update features request params on no geom ([12b49a8](https://github.com/nextgis/nextgis_frontend/commit/12b49a88adcad77a7a3e066eef2c15678b16c827))
* **ngw-kit:** update loaded date before property filter ([a8565cb](https://github.com/nextgis/nextgis_frontend/commit/a8565cb3c96c5c3394641b9cac21489c3b0eeefa))
* **ngw-kit:** use abort signal in fetch requests ([57a9d0d](https://github.com/nextgis/nextgis_frontend/commit/57a9d0d35df1c490507e1499262749735ec599ba))
* **ngw-map:** add ngw layer from resource item object ([c4118d3](https://github.com/nextgis/nextgis_frontend/commit/c4118d3835818f3ae4d356c5220a1c72a905f619))
* **ngw-map:** add promise groups handler ([9cbe6b7](https://github.com/nextgis/nextgis_frontend/commit/9cbe6b76d08b88a24c1bd4ad0041f7be6d2b2ad9))
* **ngw-mapbox:** add MVT support for addNgwlayer ([09e7bcd](https://github.com/nextgis/nextgis_frontend/commit/09e7bcd129643d8604555eb655d06cb0cc0d1a4e))
* **ngw-map:** default bounds; add mapOption for show osm baselayer ([3b8368d](https://github.com/nextgis/nextgis_frontend/commit/3b8368de62fbd773875273cba21dac07983e2fe5))
* **ngw-orm:** new updateResource conection method ([123b785](https://github.com/nextgis/nextgis_frontend/commit/123b785bf7cf1422466e340987f37e836c603ff7))
* **ngw-orm:** remove 3rd part libs to convers geom to wkt, use new ngw api ([bed453b](https://github.com/nextgis/nextgis_frontend/commit/bed453baeb6fabb0b3348f370395f930119130ea))
* **ngw-orm:** update VectorLayer.toTypescript ([483a59a](https://github.com/nextgis/nextgis_frontend/commit/483a59a4ad6c53ae8bcd5cdeb2bf478fb2e2ae65))
* **ngw-orm:** validate resource ([69f4ecb](https://github.com/nextgis/nextgis_frontend/commit/69f4ecb18ae383a1ffbf5c6b10174cddc8bc645f))
* **ngw-orm:** vector layer payload for update ([d6569e7](https://github.com/nextgis/nextgis_frontend/commit/d6569e74ef1858453cc91be2f7c173aafe5c8206))
* **ngw-uplader:** save meta on upload ([c558ebd](https://github.com/nextgis/nextgis_frontend/commit/c558ebd7ce516dc22073fb5ca874a8b6d3b62f64))
* **ngw-uploader:** make ability to upload vector resources ([2da3746](https://github.com/nextgis/nextgis_frontend/commit/2da3746c5e2fc1e0ebe023f461441853ef753423))
* **ngw-uploader:** style resource options in upload rasetr and vector methods ([20a2402](https://github.com/nextgis/nextgis_frontend/commit/20a2402e8be3505455fa45af901a506ab217a94f))
* **ngw-uploader:** use tus for file upload ([7a667da](https://github.com/nextgis/nextgis_frontend/commit/7a667daf0c3b3f854816665795dc49b1a47b7ee1))
* **ngw:** add support for `qgis_raster_style` ([6c712d0](https://github.com/nextgis/nextgis_frontend/commit/6c712d021370c945f5eda604c0071fc7487b0340))
* **ngw:** conditions and nesting for filtering ngw feature layer ([2e0668e](https://github.com/nextgis/nextgis_frontend/commit/2e0668e1c57bb05223e926387823c4f219c7286a))
* **ngw:** option to create popup content from item ([7a7a3ff](https://github.com/nextgis/nextgis_frontend/commit/7a7a3ffa44cb4165a4911312f6592e71a43f1624))
* **ol-map-adapter:** add map native adapterOptions parameter ([0a40227](https://github.com/nextgis/nextgis_frontend/commit/0a40227725979737ff28f89949ffa3d92703f93d))
* **ol-map-adapter:** add position to vector adapter layers defenition ([0eca250](https://github.com/nextgis/nextgis_frontend/commit/0eca25054cb2549f552ecb4322faf98e5e20358a))
* **ol-map-adapter:** add setLayerOpacity mapAdapter and each layer methods ([378de0a](https://github.com/nextgis/nextgis_frontend/commit/378de0a7bd149689718f9a0d13a7136e371d6e16))
* **ol-map-adapter:** add srs options to draw vector layer ([b49815d](https://github.com/nextgis/nextgis_frontend/commit/b49815d3fdd60cebcef7a2d0a32b7d5bc6abaabd))
* **ol-map-adapter:** hide and show label dynamic ([7aa7485](https://github.com/nextgis/nextgis_frontend/commit/7aa7485f55f87bdf8a08c1cf9e74ae1df5db3795))
* **ol-map-adapter:** use add layer opacity option ([e3b1ea6](https://github.com/nextgis/nextgis_frontend/commit/e3b1ea68571d83c87938774ad9b686acc16534c0))
* **ol-map-adapter:** use geojson layer label calback option ([62530af](https://github.com/nextgis/nextgis_frontend/commit/62530afced9e39b2831d60e66595c551ee851e0c))
* **ol:** implement labelField options for OL geojson adapter ([0f925bf](https://github.com/nextgis/nextgis_frontend/commit/0f925bfa817ac40f309824ba32e5484a7c7948de))
* **ol:** implemented getBounds method for OlMapAdapter ([1546211](https://github.com/nextgis/nextgis_frontend/commit/15462114a04727aeea8e44837362705a4a9bd38a))
* **ol:** labeling for circle layer paint ([576c543](https://github.com/nextgis/nextgis_frontend/commit/576c543f42d4289c04dd72ffeef50b95f7d1be5f))
* **paint:** add experimental paint 3d style ([b970433](https://github.com/nextgis/nextgis_frontend/commit/b97043374696683efdf174949a68eef3759e06e2))
* **paint:** implement of `match`-decision expression ([df6642f](https://github.com/nextgis/nextgis_frontend/commit/df6642f50b69880a63fdec2de01f469f02817787))
* **qms-kit:** add subdomains support from origin_url ([4f96383](https://github.com/nextgis/nextgis_frontend/commit/4f963838573234f0803ff22bb202fa330669d767))
* **qms-kit:** update createAdapter options interface ([dd48f8d](https://github.com/nextgis/nextgis_frontend/commit/dd48f8d382a36f2f8c384e9af919b7c777a43e61))
* **qms-kit:** use y_origin_top option ([c16f71e](https://github.com/nextgis/nextgis_frontend/commit/c16f71e569aba5cf8b1e832330fd6134365e90c7))
* **react-ngw-map:** add getContext hook to module export ([853282a](https://github.com/nextgis/nextgis_frontend/commit/853282a3ba71b30806f4081246fb82fab2333701))
* **react:** add mapbox and ol packages ([640fd70](https://github.com/nextgis/nextgis_frontend/commit/640fd7073936f887e7e861213cd0552552c55264))
* **react:** add react map toggle control component ([82eb174](https://github.com/nextgis/nextgis_frontend/commit/82eb17469564c309f10fa94d5b0cb8664210c43e))
* remove default MarkerLayerAdapter ([914c674](https://github.com/nextgis/nextgis_frontend/commit/914c674bcb59854387296b53a25c3bc06877c828))
* **tree:** TreeHelper ([b7d4503](https://github.com/nextgis/nextgis_frontend/commit/b7d4503edb5d8bba7771099066e98b4d99a51b00))
* **url-runtime-params:** remove trailing sharp from hash ([5d0b4a5](https://github.com/nextgis/nextgis_frontend/commit/5d0b4a5730ac4360da6227370d8b8d09655f55e3))
* **util:** add arrayCompare util ([c3db8c7](https://github.com/nextgis/nextgis_frontend/commit/c3db8c79e00373ba17d2faac5f68433d37d46e27))
* **util:** add coord format transformer ([47216bc](https://github.com/nextgis/nextgis_frontend/commit/47216bc48e29f190cae530bff21b62152748bbf0))
* **util:** add debounce util ([a996c15](https://github.com/nextgis/nextgis_frontend/commit/a996c15041c417344bf6162bf6c2b93802bac448))
* **util:** add keyInObj typescript helper ([c45743d](https://github.com/nextgis/nextgis_frontend/commit/c45743d6c6aa9ee29ec6fda98bd631cb0fb737e6))
* **util:** create typeHelpers utils ([12a946d](https://github.com/nextgis/nextgis_frontend/commit/12a946d99a83250355a5862d9ac3f14de1b9459f))
* **util:** move properties filter to utils library ([f378af1](https://github.com/nextgis/nextgis_frontend/commit/f378af1f29a102f27f3146cc1148d8baee5c8e36))
* **utils:** add `arrayCompareStrict` function ([c043fcf](https://github.com/nextgis/nextgis_frontend/commit/c043fcfbd4731c3a9f6a33454b9fc0278ff55a52))
* **utils:** add `full` method ([f29aa3e](https://github.com/nextgis/nextgis_frontend/commit/f29aa3e9ccf324d9044489bd311c12c765148fe9))
* **utils:** add DebounceDecorator ([4f17758](https://github.com/nextgis/nextgis_frontend/commit/4f17758c3c6b2ebf2f3802b74049478a5ae3a157))
* **utils:** add debug log util ([aad775f](https://github.com/nextgis/nextgis_frontend/commit/aad775f48feffd9316306a6de8dc5f2e596a3b78))
* **utils:** add degrees to radian transform function ([8316f97](https://github.com/nextgis/nextgis_frontend/commit/8316f972641c55fa5b84cf9eccedccd9cd20855b))
* **utils:** add flatten and unflatten functions ([b4c3aa3](https://github.com/nextgis/nextgis_frontend/commit/b4c3aa3d32bdfd74847f397d5d54e5eadd8398b8))
* **utils:** add function to get coordinates from bbox ([cef7c78](https://github.com/nextgis/nextgis_frontend/commit/cef7c78bbea8d7e72ed9606dc4602a1a8253e754))
* **utils:** add geojson eachCoordinates util ([d7cc041](https://github.com/nextgis/nextgis_frontend/commit/d7cc0419aacaced2eeeb2360c7eb89add90ca923))
* **utils:** add getPolygons coordinates function ([457a297](https://github.com/nextgis/nextgis_frontend/commit/457a297024bc0a7e3b4d944e72e11bc1a45ccc21))
* **utils:** add new tools ([03d6b20](https://github.com/nextgis/nextgis_frontend/commit/03d6b204287720fcd1eb5620fb5f38161fbe1a07))
* **utils:** add number utils ([ae1a8ba](https://github.com/nextgis/nextgis_frontend/commit/ae1a8ba8265695563ddd3af49684f765a89ad9da))
* **utils:** add options to flatten ([eebf648](https://github.com/nextgis/nextgis_frontend/commit/eebf648f4deaf4743c0afc859c2793c9d77a4922))
* **utils:** clipbord static create may throw error ([01eb17b](https://github.com/nextgis/nextgis_frontend/commit/01eb17b0b5c0c691f6cdb5b463e33c5d771c9393))
* **utils:** create universal MapControlContainer ([20c2510](https://github.com/nextgis/nextgis_frontend/commit/20c25102ba7adc9c9be3eb87407c6c8f604e401f))
* **utils:** deprecated helper utils ([c10ecb9](https://github.com/nextgis/nextgis_frontend/commit/c10ecb9bc3067257a5c2ae9927ecc1d26fbfefda))
* **utils:** geom coordinates count ([01bb2cf](https://github.com/nextgis/nextgis_frontend/commit/01bb2cfbbf9d9f8694da6b837527bfd3f4ee2d11))
* **utils:** move some utils from ngw-kit and webmap to geom ([78c0e05](https://github.com/nextgis/nextgis_frontend/commit/78c0e05c9ee91fb947c3cab9c2e084815b469f31))
* **utils:** update string util ([79cb0d8](https://github.com/nextgis/nextgis_frontend/commit/79cb0d876a49b61b878b213ec928c4ac713abdfc))
* **vue-ngw-map:** map props priority ([cdf2fc6](https://github.com/nextgis/nextgis_frontend/commit/cdf2fc6bbc14c6b8f5505c10ca67d650122183ac))
* **vue:** add GeojsonLayer ([f9cb1fd](https://github.com/nextgis/nextgis_frontend/commit/f9cb1fd2e5b4ba11faf4e22ee76f0e9576de5dac))
* **vue:** add GeojsonLayer paint param ([acae03f](https://github.com/nextgis/nextgis_frontend/commit/acae03fe016fb164579adf4abf51013974dc1795))
* **vue:** add layer toggle listener for baselayerselect ([c343fec](https://github.com/nextgis/nextgis_frontend/commit/c343fecca6f64ec8dd2c663837dedf9d3b2d1cbf))
* **vue:** add load emit in VueNgwControl ([cb71699](https://github.com/nextgis/nextgis_frontend/commit/cb71699640034f17e159c3e8dab5cec7d4bf5b3f))
* **vue:** add VueNgwLayer component ([b5f3cd3](https://github.com/nextgis/nextgis_frontend/commit/b5f3cd39671aad080568efdcfc319a11df33d6f3))
* **vue:** GeojsonLayer selected model and onClick ([d29c601](https://github.com/nextgis/nextgis_frontend/commit/d29c60173cc77b380d52817c2463302ff0dd3b28))
* **vue:** NgwlayersList bubble with propagation ([33e8d4b](https://github.com/nextgis/nextgis_frontend/commit/33e8d4bc8c97d993092a1f3b4621d8a39c6eda4e))
* **vue:** NgwLayersList ctrl key to propagation reverse ([27d9fbd](https://github.com/nextgis/nextgis_frontend/commit/27d9fbde4e4b7b979584c0a5889b8c2daf5ec350))
* **vue:** NgwLayersList propagation param ([7d45590](https://github.com/nextgis/nextgis_frontend/commit/7d45590d1cf2721f41a3e874536b54c5b6f78a09))
* **vue:** NgwLayersList watch ngwMap change ([3e2f037](https://github.com/nextgis/nextgis_frontend/commit/3e2f037ff83dcedabd7502eb65f686657a645667))
* **vues:** add onBeforeDelete hook ([4ec3bc6](https://github.com/nextgis/nextgis_frontend/commit/4ec3bc61fc94b9733e3ee2cf52e5285936c62756))
* **vue:** selection for NgwLayersList ([27f1317](https://github.com/nextgis/nextgis_frontend/commit/27f13174bdf1c60545ed16c7169eaa0817e784b5))
* **vue:** split vue-ngw-map for leaflet, ol an mapbox adapters ([4e2d149](https://github.com/nextgis/nextgis_frontend/commit/4e2d1495810480af84fee0644061157df1b6f0b5))
* **vuetify:** allow VTree scopes for NgwLayersList ([f95a842](https://github.com/nextgis/nextgis_frontend/commit/f95a84228006c48023d8e208b50b003332b77b3f))
* **vuetify:** NgwLayersList remove layer ability ([23553d4](https://github.com/nextgis/nextgis_frontend/commit/23553d4afcf31847e9b7a79519b97f35a26cf90d)), closes [#CU-jzby65](https://github.com/nextgis/nextgis_frontend/issues/CU-jzby65)
* **vuetify:** NgwLayersList set open from ngw webmap item ([e22a1b8](https://github.com/nextgis/nextgis_frontend/commit/e22a1b82f63e8b85f5fa1a9d2b8a3ac04d14ab8c))
* **vue:** update cache on resource store patch ([8c8d98b](https://github.com/nextgis/nextgis_frontend/commit/8c8d98bc0a6f6211caacdec3adf2491db983a59f))
* **vue:** use vuetify tree prop to NgwLayersList selection strategy ([0bcf72a](https://github.com/nextgis/nextgis_frontend/commit/0bcf72a002513dc56924b26a42450d3fa8c01002))
* **vue:** VueNgwControl from string  kind option ([31e560b](https://github.com/nextgis/nextgis_frontend/commit/31e560ba8808a4875a1b9307036b51ae43e3685f))
* **vue:** VueNgwMap add onLoad event ([84fea5b](https://github.com/nextgis/nextgis_frontend/commit/84fea5bac521d89afa6706584900ec03bb516361))
* **vue:** VueNgwMap bounds param watch ([2f716b3](https://github.com/nextgis/nextgis_frontend/commit/2f716b3617f1de7e25366c02af75ba76b64268c1))
* **vue:** vuex ResourceStore override delete function ability ([6c946ae](https://github.com/nextgis/nextgis_frontend/commit/6c946aebd82e91b86aa8ca9f4af4d665f1a5b41a))
* **webmap:** add `getBoundsPoly` webmap util ([218bb58](https://github.com/nextgis/nextgis_frontend/commit/218bb58bc287ac384071b8d38953764385267f8a))
* **webmap:** add addLayer onAdded option ([1be452a](https://github.com/nextgis/nextgis_frontend/commit/1be452a9b3cb761ddcb6aa6804ae0a601227358b))
* **webmap:** add async control in correct order ([be78ff3](https://github.com/nextgis/nextgis_frontend/commit/be78ff353393ac478213f1d1cb34f199fe8c9fbe))
* **webmap:** add event for layer label toggle ([d5a1a30](https://github.com/nextgis/nextgis_frontend/commit/d5a1a3083f2fb0b82e69f9a9165dfe2e99a1dcbe))
* **webmap:** add getControlContainer method ([84994fe](https://github.com/nextgis/nextgis_frontend/commit/84994feddd2afe4d849b244dbf99938c88883cf7))
* **webmap:** add labelVisibility layer adapter option ([75bc7f9](https://github.com/nextgis/nextgis_frontend/commit/75bc7f94cf55a60956ed3240900217cf8ccaf68e))
* **webmap:** add map mouse move events ([e4bd157](https://github.com/nextgis/nextgis_frontend/commit/e4bd157ed86ea49f023f63a8651165e249ac6792))
* **webmap:** add MapAdapter map options ([3742ebe](https://github.com/nextgis/nextgis_frontend/commit/3742ebef1832b160575880e0d67b117162f4591f))
* **webmap:** add setLayerPaint method ([d4f1a03](https://github.com/nextgis/nextgis_frontend/commit/d4f1a03b907280dc4806e7728270e10fb64b855f))
* **webmap:** add special MapAdapterOptions option to MapOptions ([d05e535](https://github.com/nextgis/nextgis_frontend/commit/d05e535f4cab70769e133f7ef22978a348c30f3a))
* **webmap:** add WebMapLayers.unSelectLayers method ([a855edc](https://github.com/nextgis/nextgis_frontend/commit/a855edcf541e963e5e4d5cfa81ae5c4b6e63e4f1))
* **webmap:** change default behaviour of addLayer visibility option, its now true ([c4f6994](https://github.com/nextgis/nextgis_frontend/commit/c4f6994ec507ffa641e15ca13e388a737ea92410))
* **webmap:** change default maxZoom option to 20 ([0fdd839](https://github.com/nextgis/nextgis_frontend/commit/0fdd839a158cc54be2111d7cb1749a2f6500d5c7))
* **webmap:** create webmap from TileJson ([18b9cf8](https://github.com/nextgis/nextgis_frontend/commit/18b9cf8a2bc995d922e8eaa2caaebbeb513ba1d9))
* **webmap:** do not use tilejson min max zoom settings for map ([c54d35f](https://github.com/nextgis/nextgis_frontend/commit/c54d35f4d96eea275751684098be997f6c5d8303))
* **webmap:** get zoom from tilejson ([5a1db98](https://github.com/nextgis/nextgis_frontend/commit/5a1db98c034547fecf4878e8ce5bdd3063d1a6f9))
* **webmap:** getZoom return number or fail ([e452519](https://github.com/nextgis/nextgis_frontend/commit/e452519f067eb7a3a486de24e48e0f642cd57f3f))
* **webmap:** implement WebmapLayers get Attributions onlyBaselayer option ([8e123a9](https://github.com/nextgis/nextgis_frontend/commit/8e123a9f5c257f9c0786b83e8d1f4d1cb603edfa))
* **webmap:** layer adapter waitFullLoad and crossOrigin new options ([2ab3789](https://github.com/nextgis/nextgis_frontend/commit/2ab378949c26d3eb2360dea3f7052d6348ccd9a2))
* **webmap:** make propertiesFilter async ([00ebfd6](https://github.com/nextgis/nextgis_frontend/commit/00ebfd613262ee60e72820266ac54ba82232574d))
* **webmap:** nesting for propertiesFilter utility ([cde6712](https://github.com/nextgis/nextgis_frontend/commit/cde67128858a246a4da4e5081b6ac5577e451bff))
* **webmap:** new addImageLayer shortcut WebMap method ([630f9cf](https://github.com/nextgis/nextgis_frontend/commit/630f9cf49f643c3eb97f072edcb64a22245886db))
* **webmap:** new addTileLayer shortcut WebMap method ([ce601eb](https://github.com/nextgis/nextgis_frontend/commit/ce601eb454fd6d1b06e82ed2617c042477f7f9b1))
* **webmap:** new method getCoordFromMapClick ([94cb651](https://github.com/nextgis/nextgis_frontend/commit/94cb65153f06dd2e8c84b477d7fc601716214828))
* **webmap:** new static method WebMap.get(id) to get webmap instance ([02253b6](https://github.com/nextgis/nextgis_frontend/commit/02253b64cda292acdd686c3d60472593159b9d4a))
* **webmap:** paint from expressions ([d340222](https://github.com/nextgis/nextgis_frontend/commit/d3402228c2460827ab15fa286cac26d98ab390eb))
* **webmap:** paint from properties filter ([028917c](https://github.com/nextgis/nextgis_frontend/commit/028917c4371839c3280158a1f4c014231f577b40))
* **webmap:** ratio in vectorlayer adapter interface ([dc845b7](https://github.com/nextgis/nextgis_frontend/commit/dc845b72f55b9b7ace70fff1fbb15b28c069a475))
* **webmap:** remove control from promise ([f2184f9](https://github.com/nextgis/nextgis_frontend/commit/f2184f98cba7ff85601e3ac4dab267f5b6562728))
* **webmap:** update layer adapter options ([977426f](https://github.com/nextgis/nextgis_frontend/commit/977426f8b86c53528ac00d727deb6daf50696559))
* **webmap:** update PropertiesFilter interface ([8312bd3](https://github.com/nextgis/nextgis_frontend/commit/8312bd384797c55f3646417954107885de7c9c2f))
* **webmap:** vector layer select event ([794c0c4](https://github.com/nextgis/nextgis_frontend/commit/794c0c4177fbe17e2784dac8b9cc6105a26c7b71))
* **webmap:** webmap container get set functions ([5f9249e](https://github.com/nextgis/nextgis_frontend/commit/5f9249e536e34a2fc5a9c8b0e7e51360a1220505))
* **webmap:** zoomIn and zoomOut MapAdapter optional methods ([c94483a](https://github.com/nextgis/nextgis_frontend/commit/c94483a063f339acfe789e729aab2f7d0681a90b))


### Performance Improvements

* **leaflet:** abort image overlay request on view change ([44f2acd](https://github.com/nextgis/nextgis_frontend/commit/44f2acd067dc264229ddca28e0e5d03d33cc57d0))
* **leaflet:** abort xhr tile loading on setView ([60ec4be](https://github.com/nextgis/nextgis_frontend/commit/60ec4bec931c820edc44137886d0bc4d9f93b2a4))
* **leaflet:** setViewDelay for tile layer ([043fd3e](https://github.com/nextgis/nextgis_frontend/commit/043fd3e5739b6fb69de216ca2630ea6b36bc5c5b))
* **mapbox:** selection with PropertiesFilter ([27cafa1](https://github.com/nextgis/nextgis_frontend/commit/27cafa1146ec597659a7eef838215a2078e615fe))
* **mapbox:** upgrade layer ordering ([7f5a26f](https://github.com/nextgis/nextgis_frontend/commit/7f5a26f0f885fd4d1ab41dfd1cc6dae4fbde2a1f))
* **mapbox:** vector layer click event prevent by order ([437a27c](https://github.com/nextgis/nextgis_frontend/commit/437a27cf98c2caa39c08a73a128d67fefe182ba5))
* **ngw-commector:** decrease get resource queries count ([18f3854](https://github.com/nextgis/nextgis_frontend/commit/18f38541050189fc27ee8b82d173e07de647eff3))
* **ngw-connector:** getResourceByKeyname one request ([c1612a3](https://github.com/nextgis/nextgis_frontend/commit/c1612a3a16b9102579e18388e170758e23e7a7cf))
* **ngw-kit:** abort BBOX request on map movestart ([ebd9c2b](https://github.com/nextgis/nextgis_frontend/commit/ebd9c2bd0b65f5429e0112cf483ce0110e271efb))
* **ngw-kit:** default limit to load large vector layer data ([4dcfdf8](https://github.com/nextgis/nextgis_frontend/commit/4dcfdf8c1eb5a6905f17d84c2a8d971b721b4fa2))
* **ngw-kit:** geojson adapter not blocked on data load ([4dbf64f](https://github.com/nextgis/nextgis_frontend/commit/4dbf64f95fadb680b4be6db39b08275d938f791c))
* **ngw-map:** identify only when listeners exist ([662172d](https://github.com/nextgis/nextgis_frontend/commit/662172d7be731771a70ca5b826b8f4e9c1af2929))
* **ol-map-adapter:** style function for each feature ([20e1a73](https://github.com/nextgis/nextgis_frontend/commit/20e1a73ba9d9a33fa3dbce29ae0dfdc33020eae5))
* **vuetify:** replace components gwMap param with webMapId ([c7c96c2](https://github.com/nextgis/nextgis_frontend/commit/c7c96c2539e77b59be92420049ef177cfd8ccd51))
* **vue:** Vuetify NgwLayersList set visibility only for changed ([bf7d361](https://github.com/nextgis/nextgis_frontend/commit/bf7d36174a30105a92daf3ba99397093dac4d70f))
* **webmap:** addControl coner queue ([9a441ed](https://github.com/nextgis/nextgis_frontend/commit/9a441ed54e457917586bf9f12f244f50e3d6c5f9))


### types

* **ngw-connector:** rename ([032b555](https://github.com/nextgis/nextgis_frontend/commit/032b5550d0e6d0146dd36ac6091fb978bf1668ba))
* rename interface ([8117938](https://github.com/nextgis/nextgis_frontend/commit/8117938b0e13d389df84705a5905042710e740a0))


### wip

* rename VectorLayerAdapterType ([a4779ff](https://github.com/nextgis/nextgis_frontend/commit/a4779ff53e00e9ea7d0f829e1b0f69221ec79065))
* **util:** move CancelablePromise to util ([9d7a645](https://github.com/nextgis/nextgis_frontend/commit/9d7a6454b273edf228b8bf8be353ddb8a8bc250e))


### BREAKING CHANGES

* **ngw-connector:** The getUserInfo mehod does not emit any more login events. Only login method does this
* **vue-ngw-map:** Vue is now required as peer dependency
* **ngw-uploader:** `createInput` and `dialog` methods have been moved from the `@nextgis/ngw-uploader` to the new `@nextgis/ngw-uploader-input`
* **ngw-kit:** remove default `maxBounds` option fron ngw-kit
* **webmap:** webMap.getZoom() do not return undefined more; number or fail
* **ngw-connector:** FeatureLayerFields type is now FeatureProperties
* change GetNgwLayerItemsOptions to GetNgwItemsOptions
* **ngw-kit:** `extensions` for any ngw feature request is now empty for default
* **utils:** removed latLng from MapClickEvent, use lngLat: numner[] instead
* **webmap:** changed the default paint: the fill is semi-transparent, add stroke
* `new WebMap({ mapAdapter: new MapAdapter(), ...appOptions, mapOptions: MapOptions })` > `new WebMap(mapOptions)`
* `new NgwMap(new MapAdapter(), ngwMapOptions)` > `new NgwMap(ngwMapOptions)`
* `WebMapOptions.create` is now `true` by default
* **utils:** WebMap static property utils have been removed, import utilites from `@nextgis/webmap` library instead
* **ngw-kit:** replace `import { WebMapLayerAdapter } from @nextgis/ngw-kit` to `import { NgwWebmapLayerAdapter } from @nextgis/ngw-kit` and `import { WebMapLayerItem} from @nextgis/ngw-kit` to `import { NgwWebmapLayerItem } from @nextgis/ngw-kit`
* No more default export from `qms-kit`. You should replace `import QmsKit from "@nextgis/qms-kit"` to `import { QmsKit } from "@nextgis/qms-kit"` everywhere
* No more default export from `ngw-map`. You should replace `import NgwMap from "@nextgis/ngw-map"` to `import { NgwMap } from "@nextgis/ngw-map"` everywhere
* **webmap:** the added layer `visibility` is now `true`
* LayerAdapter option baseLayer was renamed to baselayer;
* webMap.getBaseLayers() method now return LayerAdapter, not string array of ids
* rename VectorLayerAdapter types: circle > point; fill > polygon
* **ngw-kit:** rename NgwKit.utils.getIdentifyGeoJsonParams > NgwKit.utils.getIdentifyItems
* **cancelable-promise:** Removed onCancel argument from CancelablePromise. Now you should handle catch CancelError
* code formatting rules changed to prettier 2.0 compatibility
* **webmap:** New Paint specification may cause problems with types
* `propertiesFilter` removed from `@nextgis/utils`
* **util:** CancelablePromise has been removed from ngw-connecter. Now you should do this: import {CancelablePromise} from '@nextgis/utils;'
* MARKER layer adapter has been removed. Use ddLayer('GEOJSON', {data}) instead of ddLayer('MARKER', {lngLat})
* **util:** Use xport { propertiesFilter } from '@nextgis/utils'; instead of Webmap.utils.propertiesFilter
* Сhanged approach to writing commit messages. Read [convention](https://github.com/nextgis/nextgisweb_frontend/blob/master/.github/commit-convention.md)





## [1.16.9](https://github.com/nextgis/nextgisweb_frontend/compare/v1.16.8...v1.16.9) (2023-07-04)


### Features

* **webmap:** do not use tilejson min max zoom settings for map ([ca4094c](https://github.com/nextgis/nextgisweb_frontend/commit/ca4094cebad3feb20b3791bdc69742e456685f97))





## 1.16.8 (2023-05-14)


### Bug Fixes

* **build:** control-container extract css ([a02d24b](https://github.com/nextgis/nextgisweb_frontend/commit/a02d24bf2dbe246420803d5d1be9348e4b647c6d))
* **build:** fix item index.js error ([504013e](https://github.com/nextgis/nextgisweb_frontend/commit/504013e3db832138b72f6a6359175e771e937693))
* **cancelable-promise:** do not cancel already complate promise ([f32db82](https://github.com/nextgis/nextgisweb_frontend/commit/f32db820a4a818c92187dbcb07889011d04078d8))
* **cancelable-promise:** handle error for CancelablePromise.all ([0929761](https://github.com/nextgis/nextgisweb_frontend/commit/0929761d8a70ed14fa54daadb664c1337b260edd))
* **cesium-map-adapter:** extent from bounding sphere ([65b592a](https://github.com/nextgis/nextgisweb_frontend/commit/65b592a46b8404ba301867497e3e7f7535f77e83))
* **cesium-map-adapter:** set layer adapters request headers ([38074ba](https://github.com/nextgis/nextgisweb_frontend/commit/38074ba672e67a635f6c1ea7e30f7de5489a0af3))
* **cesium-map-adapter:** update geojson adapter ([40d877f](https://github.com/nextgis/nextgisweb_frontend/commit/40d877ffb72dc7f3bcbcb963d1e87f7bb5937748))
* **cesium:** add check for telset3d adapter addLayer ([3642e69](https://github.com/nextgis/nextgisweb_frontend/commit/3642e69575a4287823cd72bee569b0c9a6089eda))
* **cesium:** cesium geojson layer style ([27f4cbe](https://github.com/nextgis/nextgisweb_frontend/commit/27f4cbe3db804f6066d955b7cbf25f6f37daa7eb))
* **cesium:** change geojson extrude height set ([b00bf53](https://github.com/nextgis/nextgisweb_frontend/commit/b00bf534bba84a03ef7a38eb2011746bf9b81ec4))
* **cesium:** disable zoom undergroung ([2455e38](https://github.com/nextgis/nextgisweb_frontend/commit/2455e3807feb242d5317c219be23eb0455d3d156))
* **cesium:** do not clamp to ground 3d geojson ([121587b](https://github.com/nextgis/nextgisweb_frontend/commit/121587b7e09d44d498f6d47f304bbec3cea6a0e4))
* **cesium:** empty default imagery provider ([17396f8](https://github.com/nextgis/nextgisweb_frontend/commit/17396f843f72ac5f6629ec82d53748c259754a0b))
* **cesium:** fitBounds for not Scene3D modes ([8fbe25c](https://github.com/nextgis/nextgisweb_frontend/commit/8fbe25ca260abbac21278c574dc87f85cfe9c8ab))
* **cesium:** fix Tilset3D setHeight ([2f93801](https://github.com/nextgis/nextgisweb_frontend/commit/2f93801a559933f9472067553b7d02d857a38c50))
* **cesium:** geojson terrainsample ([deb790c](https://github.com/nextgis/nextgisweb_frontend/commit/deb790cef81f620eeef4cca9a0398fa37fb6f99b))
* **cesium:** GeoJsonAdapter pin color from empty string ([ff9a390](https://github.com/nextgis/nextgisweb_frontend/commit/ff9a390a60c9f8ba3bfbe4b9816849f8ab267c08))
* **cesium:** remove default imagery provider ([2ee228d](https://github.com/nextgis/nextgisweb_frontend/commit/2ee228d456a0305b6b5eebc8bd2a3cba9f1187db))
* **cesium:** scene requestRender on layers visibility change ([dd0dee5](https://github.com/nextgis/nextgisweb_frontend/commit/dd0dee562575fb38eda2eca347bab27072b21e93))
* **cesium:** TileAdapter baselayer ordering ([9318a37](https://github.com/nextgis/nextgisweb_frontend/commit/9318a3780105ac8d4ea8ed6673288ff3d5385dde))
* **cesium:** TileLayer ordering ([45c6fc3](https://github.com/nextgis/nextgisweb_frontend/commit/45c6fc334f6ceb5a12c671c73e13210bdfd51a46))
* **cesium:** Tileset#DAdapter set terrain height ([4245446](https://github.com/nextgis/nextgisweb_frontend/commit/42454467846f2f5b0aaab5c2a74178acc7ae1e37))
* **cesium:** Tilset3D adapter paint ([bb71211](https://github.com/nextgis/nextgisweb_frontend/commit/bb712116bd59a59d268057bf155680db55bacd5a))
* **control-container:** style url ([af64c52](https://github.com/nextgis/nextgisweb_frontend/commit/af64c5252d1f31e2333bb8dd672f1c0fa32df381))
* **demo:** import utils from cdn ([e4db110](https://github.com/nextgis/nextgisweb_frontend/commit/e4db110229976ada8abe6b35203f9a7b86411551))
* **demo:** remove layer id from ngw properties filter example ([a47dba9](https://github.com/nextgis/nextgisweb_frontend/commit/a47dba976b80822bd92ae20a9952b140f4fa18ec))
* **demo:** show codepen icon ([8d610ea](https://github.com/nextgis/nextgisweb_frontend/commit/8d610ead66c47a0d996587337f25c03551b39cde))
* **examples:** check paint opacity is number ([1fcc9a9](https://github.com/nextgis/nextgisweb_frontend/commit/1fcc9a9bd033d53d21dab0956335bde51b73e61c))
* **examples:** rapair examples ([42a770e](https://github.com/nextgis/nextgisweb_frontend/commit/42a770e124a30a2670a620fb24f74da12251cb1c))
* **examples:** set type for ngw_resource highlight layer ([ec0ab5e](https://github.com/nextgis/nextgisweb_frontend/commit/ec0ab5efe1dc04a7b898f2f7e3af54067bcff969))
* improve node/browser splitting ([b5312bb](https://github.com/nextgis/nextgisweb_frontend/commit/b5312bbb2b8dde4c9d63d4450c98ca544cdc3318))
* **item:** protect tree children arrays from modiffy ([12f3fa1](https://github.com/nextgis/nextgisweb_frontend/commit/12f3fa115df21bf829102add2a74c2bf9b434704))
* **leafelet-map-adapter:** safe make remote options ([c84e1ae](https://github.com/nextgis/nextgisweb_frontend/commit/c84e1ae4414a4d2e2d23e04bd4e6eeab2da6dcb2))
* **leafelt-map-adapter:** selected layer click event param ([aab6ed5](https://github.com/nextgis/nextgisweb_frontend/commit/aab6ed56037fc132f5b421206ac78ad626a7b3e9))
* **leaflet-map-adapter:** add getBounds validation ([cbbfcde](https://github.com/nextgis/nextgisweb_frontend/commit/cbbfcde5f61ba8c56cf5a53a71a90da31126b5d2))
* **leaflet-map-adapter:** fix BaseAdapter pane zIndex set ([bd26273](https://github.com/nextgis/nextgisweb_frontend/commit/bd262733470962e77612e152bbaf9f5d95d3f2ab))
* **leaflet-map-adapter:** geojson selection ([d260db5](https://github.com/nextgis/nextgisweb_frontend/commit/d260db579912644fdb641a72e930df3575df566b))
* **leaflet-map-adapter:** init center option ([32793bf](https://github.com/nextgis/nextgisweb_frontend/commit/32793bf237c404232cf4056ab9f6ec35eeb73d12))
* **leaflet-map-adapter:** maxBounds hotfix ([7e51591](https://github.com/nextgis/nextgisweb_frontend/commit/7e5159150552826907ec6119007b690d834d5a0e))
* **leaflet-map-adapter:** popup content height ([1ff49ca](https://github.com/nextgis/nextgisweb_frontend/commit/1ff49ca467183f14f75e607a9eb06a6b28980eec))
* **leaflet-map-adapter:** repain unSelectOnSecondClick ([1460de0](https://github.com/nextgis/nextgisweb_frontend/commit/1460de0c7e8fa671ff3a2c0e7dd47e4a6cd18954))
* **leaflet-map-adapter:** resolve geojson adapter layerdefinition problem ([a1918e6](https://github.com/nextgis/nextgisweb_frontend/commit/a1918e6fef02a061102b70b1e5bd8b0db40c32b6))
* **leaflet-map-adapter:** return zero from getZoom ([4dfbcfb](https://github.com/nextgis/nextgisweb_frontend/commit/4dfbcfb3fe8fe0e359d1fd27385729b6b64c475c))
* **leaflet:** RemoteTileLayer mixin removeTile method ([b285a72](https://github.com/nextgis/nextgisweb_frontend/commit/b285a720981910f32eb82a99b95384ba1b351b4a))
* **leaflet:** remove forgotten console logs ([f02b571](https://github.com/nextgis/nextgisweb_frontend/commit/f02b57198108f86a8869ba4e46fd28224808d1f5))
* **mapbox-gl-js:** fix for babel build ([7caf5b9](https://github.com/nextgis/nextgisweb_frontend/commit/7caf5b9602876b9740f089fbb6db637e43e6de7e))
* **mapbox-map-adapter:** change osm adapter url ([d99a2ba](https://github.com/nextgis/nextgisweb_frontend/commit/d99a2ba150b4c5c08466973bae8b7597b90b867a))
* **mapbox-map-adapter:** point paint stroke color ([4970102](https://github.com/nextgis/nextgisweb_frontend/commit/4970102b6b494e1bcdee76a2e0f39013c93aad28))
* **mapbox-map-adapter:** popup on hover ([c8ac81b](https://github.com/nextgis/nextgisweb_frontend/commit/c8ac81b69f6f224ca9d2d664de49a7f76af22fd7))
* **mapbox-map-adapter:** remove type prop frm native paint ([1e09101](https://github.com/nextgis/nextgisweb_frontend/commit/1e09101b644a32a12a804a74700ea5424b96a748))
* **mapbox-map-adapter:** show label not only for filtered layer ([0fde977](https://github.com/nextgis/nextgisweb_frontend/commit/0fde97772541f7c2c45f445e64fd6163e5af4e8e))
* **mapbox:** beforeRemove check for map exist ([3daebb0](https://github.com/nextgis/nextgisweb_frontend/commit/3daebb06389a587557861906d3202b795f07c8e4))
* **mapbox:** disable mapbox image layer ([e30c9bb](https://github.com/nextgis/nextgisweb_frontend/commit/e30c9bb13a8fb780df69ffa9578652100051ba77))
* **mapbox:** fix geojson adapter clean method ([3363237](https://github.com/nextgis/nextgisweb_frontend/commit/33632377d0da60bafd807326a2b3aa7158a1c484))
* **mapbox:** geojson adapter select ([8975ef3](https://github.com/nextgis/nextgisweb_frontend/commit/8975ef3d664c63561942bc58d5229a80ce008f2e))
* **mapbox:** geojson getFeatures method return whole source data ([adc92f9](https://github.com/nextgis/nextgisweb_frontend/commit/adc92f9c6846e183d8b4d5679a147e5965b38b41))
* **mapbox:** geojson getSelected method ([5e9044c](https://github.com/nextgis/nextgisweb_frontend/commit/5e9044cb0a5479de8e8abbaca437289a6e7a2013))
* **mapbox:** geojson layer selection with nativeFilter option ([893305c](https://github.com/nextgis/nextgisweb_frontend/commit/893305ca09272ef5876eafa829115a5a58e048f0))
* **mapboxgl-map-adapter:** clean popup on vectorlayer remove ([2af88cf](https://github.com/nextgis/nextgisweb_frontend/commit/2af88cfbbb2f450dd858a43dd459595b6412604e))
* **mapboxgl-map-adapter:** disable unselect on label hover out ([0fcdf35](https://github.com/nextgis/nextgisweb_frontend/commit/0fcdf3535a09abdf73a1c22f0ae996d0312ada54))
* **mapboxgl-map-adapter:** fix onSelect event ([4391a8b](https://github.com/nextgis/nextgisweb_frontend/commit/4391a8b3060f7828750676f172b65571bc7291f1))
* **mapboxgl-map-adapter:** geojson addlayer protected methods ([af07060](https://github.com/nextgis/nextgisweb_frontend/commit/af0706024a5427e44a45bd5fc5d22fe7013eeee8))
* **mapboxgl-map-adapter:** parse mapAdapterOptions ([6a7a748](https://github.com/nextgis/nextgisweb_frontend/commit/6a7a7482e0fd8f8d47d63521b84eaeec65cc331d))
* **mapboxgl-map-adapter:** remove image source on layer remove ([b5e2001](https://github.com/nextgis/nextgisweb_frontend/commit/b5e2001c9438d7ba248207022ffbd5ca7e28185b))
* **mapboxgl-map-adapter:** repair unselectOnSecondClick ([997c596](https://github.com/nextgis/nextgisweb_frontend/commit/997c596fcb418b78eabb80299429ab4b7e3f00b2))
* **mapboxgl-map-adapter:** select features by propertiesfilter improve ([c41bb2a](https://github.com/nextgis/nextgisweb_frontend/commit/c41bb2a1d16746c6eb2db000c1aee916c10d87b6))
* **mapbox:** propertyFilter for selected vector data ([05d94a8](https://github.com/nextgis/nextgisweb_frontend/commit/05d94a826db91351478adcd58880ef87f09ce026))
* **mapbox:** right selected event order call ([08859e5](https://github.com/nextgis/nextgisweb_frontend/commit/08859e575c6562b9028970c614b896fbe6d9f242))
* **mapbox:** set transformRequest option only then map is loaded ([9911365](https://github.com/nextgis/nextgisweb_frontend/commit/9911365fe11575707adea8195a15f0b9289fd184))
* **mapbox:** transformRequests hotfix ([762b294](https://github.com/nextgis/nextgisweb_frontend/commit/762b2941f4ad78a9980be5bf2e41a4e0ac3a30cb))
* **mapbxo:** resolve geojson selection-filter conflict ([b1b8744](https://github.com/nextgis/nextgisweb_frontend/commit/b1b8744e424625c81da7b876f04062b87dc2a78a))
* **ngw-connector:** clean cache on resource delete ([7fc716c](https://github.com/nextgis/nextgisweb_frontend/commit/7fc716cba13ea964cef8e23d19ab7577b1b6b86a))
* **ngw-connector:** disable request params list convert to object ([64b10e8](https://github.com/nextgis/nextgisweb_frontend/commit/64b10e844281a38585f3c9a870c751a44600c195))
* **ngw-connector:** do not create new instance on same url and auth ([444b745](https://github.com/nextgis/nextgisweb_frontend/commit/444b745f021669e7ff056c5c7dd3c4f43c1c46dd))
* **ngw-connector:** do not throw error on node data load6 use promise reject ([3222e01](https://github.com/nextgis/nextgisweb_frontend/commit/3222e01be3d51db0961fe927d35a7da2d998e0cf))
* **ngw-connector:** fixes to apiRequest cancel work ([e4451d8](https://github.com/nextgis/nextgisweb_frontend/commit/e4451d8a7ad349ba17692a3f906677f1a29bf691)), closes [#6](https://github.com/nextgis/nextgisweb_frontend/issues/6)
* **ngw-connector:** get resource children resourceId zero check ([d680b01](https://github.com/nextgis/nextgisweb_frontend/commit/d680b019d49765fe323bf31c5a6c08aa86da3d0b))
* **ngw-connector:** getResource cache when keyname ([1c6ff6e](https://github.com/nextgis/nextgisweb_frontend/commit/1c6ff6ed4866e04d07165372792d7d0005597995))
* **ngw-connector:** getResourceByKeyname cache ([78262a7](https://github.com/nextgis/nextgisweb_frontend/commit/78262a7e3abd230f1ac35d53c49a67d5a869a679))
* **ngw-connector:** improve compatibility with Node ([7fdec8d](https://github.com/nextgis/nextgisweb_frontend/commit/7fdec8d92e4604a5cc89e74855df8a999a8cb64f))
* **ngw-connector:** improve for node ([def5cea](https://github.com/nextgis/nextgisweb_frontend/commit/def5cea9c75de32bdd8e1ab0826e832159dbe3c4))
* **ngw-connector:** improve node/browser separation ([4ff2ef8](https://github.com/nextgis/nextgisweb_frontend/commit/4ff2ef8de6bc59bc2806744a443e01c859d5e8ec))
* **ngw-connector:** make login on connect ([7850a14](https://github.com/nextgis/nextgisweb_frontend/commit/7850a1417b3d80348b014b0dd0972584ffb91c78))
* **ngw-connector:** node request write data for no POST mode ([abf9f63](https://github.com/nextgis/nextgisweb_frontend/commit/abf9f63f66b4ad6c3753fe0659bf1c33b63d5f90))
* **ngw-connector:** remove caching for update put request ([8ff88ae](https://github.com/nextgis/nextgisweb_frontend/commit/8ff88aee98a7d3307b99867ff7f3f3827ef9b88e))
* **ngw-connector:** remove requestControl ([b1ccdfa](https://github.com/nextgis/nextgisweb_frontend/commit/b1ccdfacefff0ff89be4c8b32b37978c321d815a))
* **ngw-connector:** retunr undefined on empty apiRequest ([cb05fb0](https://github.com/nextgis/nextgisweb_frontend/commit/cb05fb099e3e051764a3039952bb9beb75d03aa0))
* **ngw-connector:** update error response status code list ([19da260](https://github.com/nextgis/nextgisweb_frontend/commit/19da26068982e5a9ade2c1db1604f1e58e09e31e))
* **ngw-connector:** use `this` in fabric method ([3904583](https://github.com/nextgis/nextgisweb_frontend/commit/3904583a33a6aa4904d9621ed6b03312007d02b4))
* **ngw-connect:** properly abort request on cancel ([a2193b7](https://github.com/nextgis/nextgisweb_frontend/commit/a2193b78c4d24b663b8850946b05712bce1046c4))
* **ngw-connect:** remove unnecessary console log ([4c3148e](https://github.com/nextgis/nextgisweb_frontend/commit/4c3148e3fc5385970f9572907de01baf8f2766b6))
* **ngw-kit:** check company_logo in settings ([cb4ba04](https://github.com/nextgis/nextgisweb_frontend/commit/cb4ba041419a94912977b7dbefd2c68ef1a4710e))
* **ngw-kit:** clean layer adapter options ([d4a0ab6](https://github.com/nextgis/nextgisweb_frontend/commit/d4a0ab671505c6b7f4561ef46b4d5921d310add2))
* **ngw-kit:** create async adapter from parent resource ([5ce6394](https://github.com/nextgis/nextgisweb_frontend/commit/5ce6394c4d9313c79f6d540df0b1683648a6af83))
* **ngw-kit:** createGeojsonAdapter propertiesFilter ([06c109f](https://github.com/nextgis/nextgisweb_frontend/commit/06c109fd4ddae20db91b15fbb7c5e7d2909aaf76))
* **ngw-kit:** do not load BBOX out of min-max zoom range ([a029ca0](https://github.com/nextgis/nextgisweb_frontend/commit/a029ca04228998da050e47d337678b223eb86715))
* **ngw-kit:** do not reassign getExtent for geojson layer ([feca330](https://github.com/nextgis/nextgisweb_frontend/commit/feca330c45fd6f96ba7d2a7bb2f6d34a47de0dba))
* **ngw-kit:** duplication of the server filter by the client ([aaa9d2d](https://github.com/nextgis/nextgisweb_frontend/commit/aaa9d2d00c626504d94ceb0fd7e50b2fe526a9ff))
* **ngw-kit:** editing for a new layer visibility standard ([2e94979](https://github.com/nextgis/nextgisweb_frontend/commit/2e94979bb7d81dbe943a8d57c9c07a2decd732f1))
* **ngw-kit:** fetchNgwLayerItems client filter ([2574448](https://github.com/nextgis/nextgisweb_frontend/commit/25744487b8b709234764138b85c9c341632b0cc6))
* **ngw-kit:** fix addNgwLayer resource options ([e2e37d4](https://github.com/nextgis/nextgisweb_frontend/commit/e2e37d4f48718afbdc0619eb43e46c49b636359a))
* **ngw-kit:** fix emppty identify geometry ([f8e85af](https://github.com/nextgis/nextgisweb_frontend/commit/f8e85af95d68f7b5cd110f8bdc72ea4369f62934))
* **ngw-kit:** fix like and ilike filter requests ([2ddb8ff](https://github.com/nextgis/nextgisweb_frontend/commit/2ddb8ffc15c78578d4145c16daaec9244468385e))
* **ngw-kit:** getIdentifyItems multiple ([36381d5](https://github.com/nextgis/nextgisweb_frontend/commit/36381d53e761a20ac1ef51f0b1d79f9ee72edf38))
* **ngw-kit:** inject item into the createRasterAdapter class factory ([ea08e3e](https://github.com/nextgis/nextgisweb_frontend/commit/ea08e3e01ce7f92b3b9b7c66164d61fe334e9e72))
* **ngw-kit:** insert headers into createOnFirstShowAdapter addLayer method ([355531e](https://github.com/nextgis/nextgisweb_frontend/commit/355531eaace44c943d7f481b585ea2f18e133cfa))
* **ngw-kit:** make async onFirstShowAdapter hide and show methods ([502b261](https://github.com/nextgis/nextgisweb_frontend/commit/502b261b478872aed0bed0657b961481c22ce109))
* **ngw-kit:** ngw webmap item childrensafe reverse ([b790e3a](https://github.com/nextgis/nextgisweb_frontend/commit/b790e3a244e3205fc64561d30b5572b3dce0fada))
* **ngw-kit:** ngw webmap items layer order ([c5dad6b](https://github.com/nextgis/nextgisweb_frontend/commit/c5dad6b1db927b7ff30da21f752c4a1d1786b70e))
* **ngw-kit:** ngw-webmap tree sublevel order ([fff0dac](https://github.com/nextgis/nextgisweb_frontend/commit/fff0dac04a7f1a8519828da42685130e015e5c90))
* **ngw-kit:** NgwWebmapItem max min zoom calculate ([7e0af25](https://github.com/nextgis/nextgisweb_frontend/commit/7e0af255ca51b7fd37b72b01d76949552cd82db4))
* **ngw-kit:** NgwWebmapLayerAdapter constuctor options ([8129ca8](https://github.com/nextgis/nextgisweb_frontend/commit/8129ca82ca94b714976aa5c08d3141116484929d))
* **ngw-kit:** NgwWebMapLayerAdapter exent constrained ([f86d804](https://github.com/nextgis/nextgisweb_frontend/commit/f86d804df70d636ab01bdd70b884f833d46d5160))
* **ngw-kit:** no load date for geojson layer if data ([40968e0](https://github.com/nextgis/nextgisweb_frontend/commit/40968e0b054f379d4494975e9426b83bf60daa9b))
* **ngw-kit:** not identify for not supported layer ([c7f710f](https://github.com/nextgis/nextgisweb_frontend/commit/c7f710f0402e9b0bf035de9dee833d9289c3e13c))
* **ngw-kit:** not stringify null on save ngw feature ([b99bcf3](https://github.com/nextgis/nextgisweb_frontend/commit/b99bcf367efd6e49c140701f9a9ba409f947164c))
* **ngw-kit:** on first adapter wait while show layer ([77ee936](https://github.com/nextgis/nextgisweb_frontend/commit/77ee9360699d61b509c64586b3984a330b22eec5))
* **ngw-kit:** order_by param ([7ff4d29](https://github.com/nextgis/nextgisweb_frontend/commit/7ff4d29d783b906dee4f9f5c78e6b73d566641fe))
* **ngw-kit:** protect firstShowAdapter from multiple creation ([be8a0c5](https://github.com/nextgis/nextgisweb_frontend/commit/be8a0c588919202613d6acd04d6f82daff2b44d9))
* **ngw-kit:** remove async from NgwWebmapItem child add ([4b9a75f](https://github.com/nextgis/nextgisweb_frontend/commit/4b9a75f6ee64700992cd95b7b992265a0564aaed))
* **ngw-kit:** remove duplicates from a query with filter by ANY condition ([f689a21](https://github.com/nextgis/nextgisweb_frontend/commit/f689a2197c0e18efa27513d440485fa785c28f76))
* **ngw-kit:** remove forgotten log ([ae16ec6](https://github.com/nextgis/nextgisweb_frontend/commit/ae16ec6bcc1dc1fe5966fe86221526580033c059))
* **ngw-kit:** remove unresolved variable ([4299ad8](https://github.com/nextgis/nextgisweb_frontend/commit/4299ad85b9493d53d2d4bb8602a8b40de19220f0))
* **ngw-kit:** resolve createGeoJsonAdapter options override II ([c211843](https://github.com/nextgis/nextgisweb_frontend/commit/c211843d65daf40c506d641dca43ef8265745ead))
* **ngw-kit:** return raster_layer resource support ([1c93522](https://github.com/nextgis/nextgisweb_frontend/commit/1c9352250a97da68b3edda671e0a3cb3daa72c80))
* **ngw-kit:** set correct options when add webmaplayeritem ([dbf779b](https://github.com/nextgis/nextgisweb_frontend/commit/dbf779b67efa1f372ed51299123eb1c792378c72))
* **ngw-kit:** set image adapter default nd param ([758e3e1](https://github.com/nextgis/nextgisweb_frontend/commit/758e3e11192fd4c6569540dd47aec76ee753cc66))
* **ngw-kit:** set NgwWebmap tree item property before layer load ([5b9335e](https://github.com/nextgis/nextgisweb_frontend/commit/5b9335ecb097b8cacb77472ab4ffcaea27f8e3f9))
* **ngw-kit:** show only one enabled webmap basemap ([1087074](https://github.com/nextgis/nextgisweb_frontend/commit/10870746582396ed8f710ea07af1d45f1b517b5c))
* **ngw-kit:** webmap item children ordering ([cfb69b0](https://github.com/nextgis/nextgisweb_frontend/commit/cfb69b074bcfc9c817c671fc66c5a33c7da14996))
* **ngw-kit:** webmap iten async addLayer method ([21ee8ac](https://github.com/nextgis/nextgisweb_frontend/commit/21ee8ac0bed083a3a762f08f519d753d6dc32c38))
* **ngw-kit:** webmapLayerItem options ([d55b4d8](https://github.com/nextgis/nextgisweb_frontend/commit/d55b4d87c1d489b83e9afc000fa616c46c8ec28d))
* **ngw-kit:** WebmapLayerItem ordering ([5b53e44](https://github.com/nextgis/nextgisweb_frontend/commit/5b53e44f64870ef54843f3943ca3fcb7aa6dd632))
* **ngw-kit:** wms adapter layers options from adapterOptions ([eabe108](https://github.com/nextgis/nextgisweb_frontend/commit/eabe108162162f404c1b3a4da02203ab4cd32318))
* **ngw-map:** constructor options ([e6f5d44](https://github.com/nextgis/nextgisweb_frontend/commit/e6f5d4448ec3ed2435e3c804205ff91b80697f4b))
* **ngw-map:** constructor options for control ([9e71281](https://github.com/nextgis/nextgisweb_frontend/commit/9e71281139d0532e574e7f2bcfef68e819f90834))
* **ngw-map:** correct ngw:select event data for raster layer ([eac1535](https://github.com/nextgis/nextgisweb_frontend/commit/eac1535944446a8a6d818e930dc532ad82311b39))
* **ngw-map:** identify order ([bbb6a1c](https://github.com/nextgis/nextgisweb_frontend/commit/bbb6a1c7295dfcaf1146d976aa8ca87a81da1cde))
* **ngw-map:** not block when error on add qms layer ([f8035e2](https://github.com/nextgis/nextgisweb_frontend/commit/f8035e2f2cc63a471cfa5b57a9c841e8beabadad))
* **ngw-map:** return default map bounds ([4080d4a](https://github.com/nextgis/nextgisweb_frontend/commit/4080d4a51bbb9e3c6860d6b257ada14d0e46cc2b))
* **ngw-ol:** container style ([5d71e9e](https://github.com/nextgis/nextgisweb_frontend/commit/5d71e9ea1f63376e9c533d24eb45240a34c9e167))
* **ngw-ol:** layer min-max zoom options ([9985656](https://github.com/nextgis/nextgisweb_frontend/commit/998565639078e64cabf4fc3a54d16bea636a94b7))
* **ngw-orm:** remove console log ([ed3b937](https://github.com/nextgis/nextgisweb_frontend/commit/ed3b937b451ec5d4c9e15be785f88a0fd8e218df))
* **ngw-orm:** return sync resource ([d7dc600](https://github.com/nextgis/nextgisweb_frontend/commit/d7dc600ec95060dd124742f12542b22abfff5a7e))
* **ngw-orm:** vector resource geometry ([0bf7863](https://github.com/nextgis/nextgisweb_frontend/commit/0bf78638b19b2661d74c347ec257b45bbadd4e90))
* **ngw-uploader:** correct imports and sandbox url ([4d78e25](https://github.com/nextgis/nextgisweb_frontend/commit/4d78e25f758d4f4274c5914bd319e7e788e68d23))
* **ngw-uploader:** fix createGroup helper method ([7ed6a04](https://github.com/nextgis/nextgisweb_frontend/commit/7ed6a0455eeb17c4c0b6c330bbcc17bfff9df32a))
* **ngw-uploader:** fixUrlStr for tus uploader ([fcab54c](https://github.com/nextgis/nextgisweb_frontend/commit/fcab54c747c1393cfc11f95a9e854177ea75be91))
* **ngw-uploader:** unification of resource createion options ([0596e97](https://github.com/nextgis/nextgisweb_frontend/commit/0596e972ec9bdace8b43c36ecc9c4a09433d6162))
* **ngw-сщттусещк:** resource search query parent_id param ([a1079d4](https://github.com/nextgis/nextgisweb_frontend/commit/a1079d42219e4997840eb59cd7e413ccf785590b))
* **ngw:** create async adapter for webmap ([57e1a19](https://github.com/nextgis/nextgisweb_frontend/commit/57e1a19d9e33a585da28f945a96c36697f5b9395))
* **ngw:** get geojson request options ([f8e4c25](https://github.com/nextgis/nextgisweb_frontend/commit/f8e4c258cecd4f8294e51f07cee7d0e8b09d504a))
* **ngw:** ngw webmap resource ordering ([fb0e502](https://github.com/nextgis/nextgisweb_frontend/commit/fb0e5023c7f17e9b6200c1406081e5691a2941f5))
* **ngw:** return support for vector layer adapter ([f646919](https://github.com/nextgis/nextgisweb_frontend/commit/f646919d244b8e3e9017849116dafd0c45e31dcf))
* **nngw-kit:** resolve create geojson adapter options override ([a26c611](https://github.com/nextgis/nextgisweb_frontend/commit/a26c611fc046bb9bcd509c34d45b0bf9338d6537))
* **ol-map-adapter:** do not return nothing from poinermove cb ([9733170](https://github.com/nextgis/nextgisweb_frontend/commit/973317011e0fa486e4af558dace029e7834c840b))
* **ol-map-adapter:** geojson adapter layer remove ([8ec9df3](https://github.com/nextgis/nextgisweb_frontend/commit/8ec9df39941c4f1ccfbabfbe0ead2ec9138642bb))
* **ol-map-adapter:** geojson adapter style function type detection ([c71d83f](https://github.com/nextgis/nextgisweb_frontend/commit/c71d83f45822138428bdd4ebedbc67ecefaead9d))
* **ol-map-adapter:** geojson labelField only for string ([c23465b](https://github.com/nextgis/nextgisweb_frontend/commit/c23465bec5cf1f992cbb1edaf1b561b380a9e73c))
* **ol-map-adapter:** label type for geojson adapter ([2d45597](https://github.com/nextgis/nextgisweb_frontend/commit/2d45597bab4788af54facdaa17893b3f343a7bc6))
* **ol-map-adapter:** repair unselect on second click ([7fc2252](https://github.com/nextgis/nextgisweb_frontend/commit/7fc22521e07a281397f9e891c71038d0a96b7ac6))
* **ol:** css control fixes ([facf608](https://github.com/nextgis/nextgisweb_frontend/commit/facf608fa99064da1a3b817497b0317890b77915))
* **ol:** geojson label null field ([da60ffb](https://github.com/nextgis/nextgisweb_frontend/commit/da60ffbd7773ba6d0582a627e36b4476fc2c9d03))
* **ol:** no vector layer label for undefined property ([fd873e3](https://github.com/nextgis/nextgisweb_frontend/commit/fd873e3bc7a6d778bdbe73519c099553f4deb75c))
* **ol:** remove tileAdapter pixelratio option ([ad54406](https://github.com/nextgis/nextgisweb_frontend/commit/ad54406efed015c163dbc2889b4a9c0b819b5d3a))
* **properties-filte:** allow any chars for `like` and `ilike` search ([1d6ee0f](https://github.com/nextgis/nextgisweb_frontend/commit/1d6ee0ffc869b7633642eff760c413c813ba8701))
* **properties-filter:** add field type check for like\ilike filter ([d9d0489](https://github.com/nextgis/nextgisweb_frontend/commit/d9d0489fa5dcfb1b1ecd6232fac2d67ba661ac13))
* **properties-filter:** repair like and ilike operations ([d5eb13a](https://github.com/nextgis/nextgisweb_frontend/commit/d5eb13a7fa524ad81f547a0090c4a3ae4fb9b0c4))
* provide support for map preclick event ([c7b7f66](https://github.com/nextgis/nextgisweb_frontend/commit/c7b7f662f6e0507cf20fb8a43e4bb22547c9b18b)), closes [#8](https://github.com/nextgis/nextgisweb_frontend/issues/8)
* **qms-kit:** createQmsAdapter options ([04ccae9](https://github.com/nextgis/nextgisweb_frontend/commit/04ccae96a14796db00314a369f36c6f7ae40813c))
* **qms-kit:** mix layerAdapter class property ([502cdcf](https://github.com/nextgis/nextgisweb_frontend/commit/502cdcf87e40c09e8cbc31a322ab40872a813a98))
* **qms:** add createQmsAdapter options ([52e6ae1](https://github.com/nextgis/nextgisweb_frontend/commit/52e6ae182d8e8d4f8195b5f0ada15d8d258a1d55))
* remove require imports ([2674a8c](https://github.com/nextgis/nextgisweb_frontend/commit/2674a8ce29ef4116b939283ee1f4ec02b26b8025))
* rename Clipboard ([abfde3e](https://github.com/nextgis/nextgisweb_frontend/commit/abfde3ee02e7038dc106056c9458478c34e97464))
* replace emitter.of by emitter.removeListener ([a92b281](https://github.com/nextgis/nextgisweb_frontend/commit/a92b2810df7fae74bb58f50d6791a21bb4a4ef0e))
* **util:** arrayCompare typecasting ([80326b2](https://github.com/nextgis/nextgisweb_frontend/commit/80326b22e3ba78f9d33fe0006a1c5fbfe3751537))
* **utils:** applyMixin options on no replace ([904caa3](https://github.com/nextgis/nextgisweb_frontend/commit/904caa3c80a0bc96c7ac961ee70436052def1cfa))
* **utils:** fix objectDeepEqual function ([a70d626](https://github.com/nextgis/nextgisweb_frontend/commit/a70d62647d06b83a3497fb3f1dddc405903ac101))
* **utils:** function name typos ([2b86610](https://github.com/nextgis/nextgisweb_frontend/commit/2b86610669d0d1075008c0523af21159634e5f47))
* **utils:** update applyMixins util to allow babel build ([9905326](https://github.com/nextgis/nextgisweb_frontend/commit/99053262f9dc71236f1bcfa934fa5eb5d0072e71))
* **vue:** fix vue observable leaks ([53fcb88](https://github.com/nextgis/nextgisweb_frontend/commit/53fcb886ada33e8deddd40d7899cab76e48d47f6))
* **vue:** layer and control components ([a2da2df](https://github.com/nextgis/nextgisweb_frontend/commit/a2da2df66099cbd2ba3aaa2687d6a818c9fa245b))
* **vue:** NgwlayersList independent mode ([568cc1b](https://github.com/nextgis/nextgisweb_frontend/commit/568cc1b9ef3ab77ad1cdbdd9fdc4df0ce921a676))
* **vue:** NgwLayersList selection event ([be63e99](https://github.com/nextgis/nextgisweb_frontend/commit/be63e9999449acca6a9daf535fc2669c1e4e3299))
* **vue:** NgwlayersList visibility toggle ([1a85fc6](https://github.com/nextgis/nextgisweb_frontend/commit/1a85fc61cd49fc5d0d9474041d701512b993cc8b))
* **vue:** NgwLayersList webmap visibility ([90a5bc1](https://github.com/nextgis/nextgisweb_frontend/commit/90a5bc1647882f6c37a4e518fbca01f46f289368))
* **vue:** prop definition ([303dada](https://github.com/nextgis/nextgisweb_frontend/commit/303dada8e3478a5273e72abf90d6e357ee4ab57b))
* **vue:** saveselection of webmap in NgwLayersList ([1fe8c28](https://github.com/nextgis/nextgisweb_frontend/commit/1fe8c289d3b513ef2a0a85c23b6a4b5f028e3664))
* **vue:** selection for items with properties and tree ([23f0709](https://github.com/nextgis/nextgisweb_frontend/commit/23f0709c9a37e755d2a11828d8b4f3a7d955745d))
* **vue:** set types for VueNgwMap adapter components ([51361df](https://github.com/nextgis/nextgisweb_frontend/commit/51361dfd913174ec025f954aadbef9ad42302b31))
* **vuetify:** allow custom label slot for NgwLayersList ([e0b6e30](https://github.com/nextgis/nextgisweb_frontend/commit/e0b6e30b96eec6eb81e71f9b7ae239b38c8e9c4d))
* **vuetify:** correction for set empty BasemapSelect text ([7a5ac48](https://github.com/nextgis/nextgisweb_frontend/commit/7a5ac48724243c0c38b39a808561b222493bf9af))
* **vuetify:** improve BaselayerSelect ([76a047c](https://github.com/nextgis/nextgisweb_frontend/commit/76a047ce6bd4dfa591cd650a30e0f2648bd4b448))
* **vuetify:** NgwLayersList init select ([4b9cce0](https://github.com/nextgis/nextgisweb_frontend/commit/4b9cce04fe3b819a993a88bee47bad66592bd19a))
* **vuetify:** NgwLayersList root item hide ([73ab6d1](https://github.com/nextgis/nextgisweb_frontend/commit/73ab6d180444843b9ace2bb36d2b797950762806))
* **vuetify:** NgwLayersList visibility for webmap root item ([d092ba2](https://github.com/nextgis/nextgisweb_frontend/commit/d092ba21e949e46797b9ce9d60f88f1810ce1ca4))
* **vuetify:** pass $attrs from parent ([8ab3a36](https://github.com/nextgis/nextgisweb_frontend/commit/8ab3a36f609875a593739c5d9cb8de5abb0b7b28))
* **vuetify:** update items on init ([a153fd5](https://github.com/nextgis/nextgisweb_frontend/commit/a153fd5de0804e0b8e88f2a488c879883e033416))
* **vue:** VueNgwLeaflet default icons for FF ([f5bd704](https://github.com/nextgis/nextgisweb_frontend/commit/f5bd704ab7bec19807fa7fcdcd2c71cab4d991fd))
* **webmap:** add check for fitBounds extent ([3f9a746](https://github.com/nextgis/nextgisweb_frontend/commit/3f9a7464146006e234cf69091b35f2b21d4c0464))
* **webmap:** add check for layer exist on properties filter ([eb8ee91](https://github.com/nextgis/nextgisweb_frontend/commit/eb8ee9149fb4b1bb72c6eb2a6b0e662961430d3b))
* **webmap:** addLayer adapter options set ([1189513](https://github.com/nextgis/nextgisweb_frontend/commit/1189513b3e0651af0c088a22fac5c91c878f1a79))
* **webmap:** constructor options; move controls options from ngw to webmap ([5a3b582](https://github.com/nextgis/nextgisweb_frontend/commit/5a3b58209126a5b1e7a802ae8503129b11602512))
* **webmap:** disable experimental left and right control positions ([7658504](https://github.com/nextgis/nextgisweb_frontend/commit/765850439199c5bd6bc961245ba8558111513132))
* **webmap:** editing for new layer visibility standard ([960cba5](https://github.com/nextgis/nextgisweb_frontend/commit/960cba596dc1e13de0da23b5bcd79f7581af5834))
* **webmap:** get layers method only string keys ([a14017b](https://github.com/nextgis/nextgisweb_frontend/commit/a14017bdcba2fcc2989b4d7a2cbc1b393694e6b8))
* **webmap:** hide the rest when base layer showing ([4cd3950](https://github.com/nextgis/nextgisweb_frontend/commit/4cd3950c95fd5987819a206295ba6518023c7ff2))
* **webmap:** layer upadate is async ([c59fd21](https://github.com/nextgis/nextgisweb_frontend/commit/c59fd21a3f5a7cd7fa2d1c2c07b33eb3ed5a5214))
* **webmap:** not use ordering for layer id ([8c912df](https://github.com/nextgis/nextgisweb_frontend/commit/8c912df45f49107e3bbfd1dd686f92d25d84059b))
* **webmap:** remove addLayer dublicate id ([7cb8121](https://github.com/nextgis/nextgisweb_frontend/commit/7cb812136d3941b43094345fdaf4b6672f25ca96))
* **webmap:** set zero zoom ([fe61b84](https://github.com/nextgis/nextgisweb_frontend/commit/fe61b846f95534a657a23d8fa883ac1ac4a13d94))
* **webmap:** toggle layer visibility ([11147de](https://github.com/nextgis/nextgisweb_frontend/commit/11147de06463fa9ec77dac7ff3057253335dada9))
* **webmap:** webmap constructor options ([e096e72](https://github.com/nextgis/nextgisweb_frontend/commit/e096e723d76b8db753ecdd0248b601f24fcb5026))
* **webmap:** ZoomState may be only integer ([201c647](https://github.com/nextgis/nextgisweb_frontend/commit/201c64766e8470fc40015bcbfb2f1cd5540f9329))


### Build System

* qms-kit to rollup ([6cf124f](https://github.com/nextgis/nextgisweb_frontend/commit/6cf124fde63bedac45ac679a44d920050bbb724b))
* wepmap to rollup ([c6f038a](https://github.com/nextgis/nextgisweb_frontend/commit/c6f038ad6bcd2a9581f852b35600b2560381c246))


### chore

* build; eslint ([ee1e03d](https://github.com/nextgis/nextgisweb_frontend/commit/ee1e03d85625b02a09c2ee1e4d66007fbf57d626))
* **vue-ngw-map:** update dependencies ([13fc35d](https://github.com/nextgis/nextgisweb_frontend/commit/13fc35dbd959c49d62fb8fad46534eb4da1a6684))


### Code Refactoring

* change WebMap and NgwMap constructor options ([3b05f95](https://github.com/nextgis/nextgisweb_frontend/commit/3b05f959d6285c62aa08332c9342f24b82a3e732))
* **ngw-kit:** naming ([434411a](https://github.com/nextgis/nextgisweb_frontend/commit/434411a8b2f7e63d436632821d11d0e476d410b3))
* rename layerAdapter baseLayer option to baselayer ([e5c595d](https://github.com/nextgis/nextgisweb_frontend/commit/e5c595d6df24b1b22906ad1e06eb60bf0327e9c0))
* **utils:** update geom utils ([43c11b0](https://github.com/nextgis/nextgisweb_frontend/commit/43c11b0f3c45b22ab66789bd00594d34078316f3))
* **webmap:** change default paint ([e0325e9](https://github.com/nextgis/nextgisweb_frontend/commit/e0325e9edf723b0f6e612cf67e2b6c4cff14c06d))


### Documentation

* update changelog ([1ce6a32](https://github.com/nextgis/nextgisweb_frontend/commit/1ce6a3211d11ba19ebbcd5dca151be29dde2cc6c))


### Features

* add BBOX+ strategy; extends options for setView ([309b697](https://github.com/nextgis/nextgisweb_frontend/commit/309b697e141adf6eedeb85c87b6fa89b9b629c13))
* add get default controls function ([f7e9c51](https://github.com/nextgis/nextgisweb_frontend/commit/f7e9c51f86dff8e7df12b8ec1117b78a44749d3e))
* add getExtent method for all mapAdapters GeoJsonLayerAdapter ([7e8010f](https://github.com/nextgis/nextgisweb_frontend/commit/7e8010f7d5579f2b7909a31a2073479de1faa6a5))
* add library `@nextgis/paint` ([0f72300](https://github.com/nextgis/nextgisweb_frontend/commit/0f723006c722cc0e183a3c2dcfe7b2366e63cd96))
* add library `@nextgis/properties-filter` ([8ec97de](https://github.com/nextgis/nextgisweb_frontend/commit/8ec97de9bd48112211c11cb39eb2da857dd21cac))
* add library cancelable-promise ([2cfb08f](https://github.com/nextgis/nextgisweb_frontend/commit/2cfb08f1143a773a43f1279690e0c9a7e2b2fec5))
* add nativeOptions for alladdLayer adapter methods ([c98568f](https://github.com/nextgis/nextgisweb_frontend/commit/c98568f1f122fc67fdfc911500aa2c509149e293))
* add new library `ControlContainer` ([bf566e2](https://github.com/nextgis/nextgisweb_frontend/commit/bf566e218c53462f65a1e0574d812a6e1c667e06))
* add new library `progress` ([e6302cc](https://github.com/nextgis/nextgisweb_frontend/commit/e6302cca534fc2890dbf64a4590c224181e85d41))
* add react-ngw-leaflet library ([b2234aa](https://github.com/nextgis/nextgisweb_frontend/commit/b2234aa488070086481294920296e5c7211c1aae))
* add setViewDelay options to control map update ([a83e5ab](https://github.com/nextgis/nextgisweb_frontend/commit/a83e5ab9ed6207e0a41fd31a3c56cd14a512c50d))
* add WmsLayerAdapter ([aec0ce1](https://github.com/nextgis/nextgisweb_frontend/commit/aec0ce15ddb5292b6334833bcab8812400815d0b))
* **area:** add new Area package ([c723d1a](https://github.com/nextgis/nextgisweb_frontend/commit/c723d1a144d9218ae1c586ac633afaa01bcc3c94))
* **cache:** add array to match options deep compare ([6b8a096](https://github.com/nextgis/nextgisweb_frontend/commit/6b8a09676c40b6a3c1d86819043af4ec9aa34ce9))
* **cache:** add namespaces support ([f65b6ec](https://github.com/nextgis/nextgisweb_frontend/commit/f65b6ec88885af749b7095dbb7b8dc97f9d6c34d))
* **cache:** new package to cache key value with async ability ([48fce9b](https://github.com/nextgis/nextgisweb_frontend/commit/48fce9b6450556b7684731f873039ed6a22b907b))
* **cancelable-promise:** add control GetOrCreateDecorator ([c99091b](https://github.com/nextgis/nextgisweb_frontend/commit/c99091bcbe193756787879094639172e1a7a0b98))
* **cancelable-promise:** add timeout ([5b48e4b](https://github.com/nextgis/nextgisweb_frontend/commit/5b48e4b7e53a64a0f29adb4940c0d0dce2e85c7c))
* **cancelable-promise:** create abort control ([c915206](https://github.com/nextgis/nextgisweb_frontend/commit/c915206ffad61c28e1020587a41f8844862f3074))
* **cancelable-promise:** throw CancelError instead of onCancel callback ([087180a](https://github.com/nextgis/nextgisweb_frontend/commit/087180adc9bcea72d1fd02ebdaaef3fd751b0a52))
* **cancelable-promise:** шьзкщму PromisesControl ([e68b127](https://github.com/nextgis/nextgisweb_frontend/commit/e68b127779e7da634225cec6354198c67ecae874))
* **casium:** zoomIn and zoomOut onground control ([e8f9350](https://github.com/nextgis/nextgisweb_frontend/commit/e8f9350143cc9e26c364826d4534e31fd72d641b))
* **cesium-map-adapter:** add geojson adapter getExtent method ([6cd5b2b](https://github.com/nextgis/nextgisweb_frontend/commit/6cd5b2b3c936cc4bdb6c4a198b89e94a024e7663))
* **cesium-map-adapter:** add map click event ([93ec86a](https://github.com/nextgis/nextgisweb_frontend/commit/93ec86a808fe765576d491c6694c3fc5cffa8d7a))
* **cesium-map-adapter:** add subdomains for TileAdapter ([4e8eb42](https://github.com/nextgis/nextgisweb_frontend/commit/4e8eb428a3769fb95d08bf18417b03885e597fc7))
* **cesium-map-adapter:** add watchTerrainChange geojson option ([54a5a67](https://github.com/nextgis/nextgisweb_frontend/commit/54a5a670b5918a4bf41862a8a8ec7b8db1d1b28c))
* **cesium-map-adapter:** remove camera inertion ([c8e4073](https://github.com/nextgis/nextgisweb_frontend/commit/c8e40732dac3f923d6a592ce5e5d93dcd0560936))
* **cesium:** add heightOffset geojson option ([dd51756](https://github.com/nextgis/nextgisweb_frontend/commit/dd517565d251f1184d1e5b11b46850bdc3eaca77))
* **cesium:** add mapAdapter listeners and getBounds method ([3aaa0a7](https://github.com/nextgis/nextgisweb_frontend/commit/3aaa0a7eef959e45cf2cd86375c08677a38e4ac7))
* **cesium:** add maximumScreenSpaceError option for tilset3d adapter ([bfb0a65](https://github.com/nextgis/nextgisweb_frontend/commit/bfb0a65171d44a3d32c012170ef56480f3d3566b))
* **cesium:** add scale and rotate for 3d model adapter ([b443004](https://github.com/nextgis/nextgisweb_frontend/commit/b4430040a9729f23fd847a1800067b094fb2b4cb))
* **cesium:** add Tileset3dAdapter ([872d485](https://github.com/nextgis/nextgisweb_frontend/commit/872d4854e76ec30a1dc3e2e397218d86465dcd7d))
* **cesium:** add tilset3d adapter paint options ([445e3e7](https://github.com/nextgis/nextgisweb_frontend/commit/445e3e717e64f2d859ecbf62b82239710d665e34))
* **cesium:** change default screenSpaceError value ([964bbe1](https://github.com/nextgis/nextgisweb_frontend/commit/964bbe12492b4fb2bba6cec04d3a926210abe866))
* **cesium:** change layers height on terrain change ([4f67f44](https://github.com/nextgis/nextgisweb_frontend/commit/4f67f442adf5d52cd2538d26af752ee1612cd25d))
* **cesium:** extrude3d paint option ([d535fc6](https://github.com/nextgis/nextgisweb_frontend/commit/d535fc664f8acc1d99aaf2e93a70376ab4b6b7c9))
* **cesium:** fitBounds up tp terrain ([733207a](https://github.com/nextgis/nextgisweb_frontend/commit/733207add48dbaa6f811673129ea6485b70de834))
* **cesium:** geojson adapter paint ([4de7367](https://github.com/nextgis/nextgisweb_frontend/commit/4de7367fc7203d0ba11328a837be1098e6e710fe))
* **cesium:** get extent of tileset3D ([07bacb7](https://github.com/nextgis/nextgisweb_frontend/commit/07bacb7c82dfc82fd87883708b80b4a6a3443a53))
* **cesium:** implement getCenter ([6eb5db5](https://github.com/nextgis/nextgisweb_frontend/commit/6eb5db52ac974a5cfcb7407ced56982b2a22dd6b))
* **cesium:** pin paint implementation for geojson layer ([d2952ff](https://github.com/nextgis/nextgisweb_frontend/commit/d2952ff9b502575a09d53546c5a7089eff4e986f))
* **cesium:** set custom logo ([4cce1eb](https://github.com/nextgis/nextgisweb_frontend/commit/4cce1eb606b6204b03173b8359c0b3f098fc0f33))
* **cesium:** set scene view from new adapter option ([04c412f](https://github.com/nextgis/nextgisweb_frontend/commit/04c412f618d8252d06d238b07b6399ee92fea180))
* **cesium:** skipLevelOfDetail by default ([7b9bf9f](https://github.com/nextgis/nextgisweb_frontend/commit/7b9bf9f13003348d0998b4c9eb268cc74f3466b6))
* **cesium:** tilset 3d adapter height options ([f28f94a](https://github.com/nextgis/nextgisweb_frontend/commit/f28f94a90a03ea34e385f6afd9b272197198b030))
* **cesium:** update layer and map adapter ([c942b1a](https://github.com/nextgis/nextgisweb_frontend/commit/c942b1a741618e6e3d57737dc91257a7dde6aa83))
* **clipboard:** on static copy return operation status ([dac89f0](https://github.com/nextgis/nextgisweb_frontend/commit/dac89f0e82641b7b91b9d1630cadade4b857c1fd))
* **control:** add universal zoom control ([d1371be](https://github.com/nextgis/nextgisweb_frontend/commit/d1371be1f88085dcfc864de31a7d4d89f2690216))
* **demo:** add new example for simple resource table ([94d650c](https://github.com/nextgis/nextgisweb_frontend/commit/94d650ceb51096c8f632f3633052a9263b73dde8))
* **demo:** add search for left sidebar ([493bb35](https://github.com/nextgis/nextgisweb_frontend/commit/493bb35eefff92d63efcdeb27678d32db9c6d91a))
* **dom:** add new options o loadScript function ([eda94e2](https://github.com/nextgis/nextgisweb_frontend/commit/eda94e2e7fb4ce06a59f372928cffce64e5435a8))
* eslint no-dupe off; object utils; propertiesFilter generic ([6989c5c](https://github.com/nextgis/nextgisweb_frontend/commit/6989c5c03548669db771eabcbce2c3f0a8f9843e))
* **eslint:** add prettier rules ([98cd0e2](https://github.com/nextgis/nextgisweb_frontend/commit/98cd0e21e7b1300323e3a5d09a39bf71f8b40a64))
* **example:** new ngw_layer_properties_filter example ([1abc86b](https://github.com/nextgis/nextgisweb_frontend/commit/1abc86bd8683f2c533e9c808e7e4e1591b727e03))
* **geocoder:** add new geocoder package ([57279db](https://github.com/nextgis/nextgisweb_frontend/commit/57279dbbee29b25223054bb2adf4bfb5b020e9aa))
* **geocoder:** index for all result items ([b76f518](https://github.com/nextgis/nextgisweb_frontend/commit/b76f51834edd251943e5442fba90cd14fccb7807))
* handle vector layer mouse over and out events ([1f537c2](https://github.com/nextgis/nextgisweb_frontend/commit/1f537c277b433db365b319d4bbdfb26aa44528fd))
* **icons:** make ability ro use custom svg ([ad73e50](https://github.com/nextgis/nextgisweb_frontend/commit/ad73e5022ecf0c5e26153e61414a86e587fff709))
* improve geojson adapter multiselect ([2c9c01c](https://github.com/nextgis/nextgisweb_frontend/commit/2c9c01c42757c87c4d588e97802f8d2626c5b078))
* improve popup, add new options, ol support ([e3ea91b](https://github.com/nextgis/nextgisweb_frontend/commit/e3ea91b91d03a4cef471c5c92a09a7fa0640b90a))
* **item:** add @nextgis/tree dependency ([8f5f4e7](https://github.com/nextgis/nextgisweb_frontend/commit/8f5f4e702ee6deaab6cca7f36a90ba06ee9c000c))
* **leaflet-map-adapter:** add position to vector adapter layers definition ([053ccf0](https://github.com/nextgis/nextgisweb_frontend/commit/053ccf05ed8d9d76592c8ca648365e176c609277))
* **leaflet-map-adapter:** change geojson layer opacity ([9862e2d](https://github.com/nextgis/nextgisweb_frontend/commit/9862e2de02efeef0bc55102ecdac942d0687f036))
* **leaflet-map-adapter:** label redraw on map position change ([b8c926e](https://github.com/nextgis/nextgisweb_frontend/commit/b8c926eb0109aa4e155097c23d436de891a4fc11))
* **leaflet-map-adapter:** setMinZoom on maxExtent ([5e16191](https://github.com/nextgis/nextgisweb_frontend/commit/5e16191f7b81a29b41b2c6873cb33ccd0e84afea))
* **logging:** add logging package ([fac3cb8](https://github.com/nextgis/nextgisweb_frontend/commit/fac3cb8cc12ebf8a30ec3d6d83f5cb3c13364d10))
* **logging:** add new options ([d64aaa9](https://github.com/nextgis/nextgisweb_frontend/commit/d64aaa9370e32f07d58af7d2ae1bfff5282cb3c5))
* **mapbox-gl-js:** improve popup ([dbec3c5](https://github.com/nextgis/nextgisweb_frontend/commit/dbec3c5f68275e72dc91bfa4a7f21164aa9bdc62))
* **mapbox-map-adapter:** GeoJson layer label workaround ([6c73629](https://github.com/nextgis/nextgisweb_frontend/commit/6c736293bf498591d27fc050848503802e9da94e))
* **mapbox-map-adapter:** MVT match paint ([4115554](https://github.com/nextgis/nextgisweb_frontend/commit/41155542218ef1e28fa57803f586cfa384df4784))
* **mapbox-map-adapter:** set opacity with native paint ([4751d0b](https://github.com/nextgis/nextgisweb_frontend/commit/4751d0bdf178c6812590f11196e97f696a01c303))
* **mapbox-map-adapter:** upgrade maplibre to 2.x.x ([6eb84d4](https://github.com/nextgis/nextgisweb_frontend/commit/6eb84d4a5595b98f1b608f91f11d770aaa9a5867))
* **mapbox-map-adapter:** use direct mapAdapteOptions style ([80b0d7b](https://github.com/nextgis/nextgisweb_frontend/commit/80b0d7bddaed6484651604bb13bbab9a5549f36f))
* **mapboxgl-map-adapter:** add popup for selected feature ([bf7ee99](https://github.com/nextgis/nextgisweb_frontend/commit/bf7ee994ba4307c2a85bc28c985198f000c463de))
* **mapboxgl-map-adapter:** add setLayerOpacity methods ([3f84f3e](https://github.com/nextgis/nextgisweb_frontend/commit/3f84f3e44f776fb685afa66f0d8f5fa0165f3806))
* **mapboxgl-map-adapter:** implement labelOnHover option ([2e575b3](https://github.com/nextgis/nextgisweb_frontend/commit/2e575b349f06adc6f6a6906b4ca592ec4b0362fc))
* **mapboxgl-map-adapter:** label on hover improve ([63890c8](https://github.com/nextgis/nextgisweb_frontend/commit/63890c81435cf690543b1e10a83ce10f2a9284c2))
* **mapboxgl-map-adapter:** set maxBounds init map option ([29b5152](https://github.com/nextgis/nextgisweb_frontend/commit/29b5152a81d01e582f40ae2a45ec9ef165b98f6e))
* **mapobxgl-map-adapter:** improve map initializing ([a15d43c](https://github.com/nextgis/nextgisweb_frontend/commit/a15d43c61fc56066bb505a0c841237af1c464bac))
* move getIdentifyRadius from ngw-map to utils package ([159cbfc](https://github.com/nextgis/nextgisweb_frontend/commit/159cbfccb0ee32c774c2b32f5599d05146df9006))
* new @nextgis/dom library ([572d4c2](https://github.com/nextgis/nextgisweb_frontend/commit/572d4c2c554eb4da30be01c25a2d14cd4125d847))
* **nge-kit:** add uploadFeatureAttachment util ([da40397](https://github.com/nextgis/nextgisweb_frontend/commit/da40397b7cc3943c9570dc13eb3ca7420f97a6ee)), closes [#CU-m356](https://github.com/nextgis/nextgisweb_frontend/issues/CU-m356)
* **nglog:** add eachLog option ([c3605a2](https://github.com/nextgis/nextgisweb_frontend/commit/c3605a2feb9b19f33650147970799876f768a10a))
* **nglog:** add session and duration fields ([300ca5a](https://github.com/nextgis/nextgisweb_frontend/commit/300ca5ad1e6e6436d82b0b67589f4b04cd85fc94))
* **ngw-connector:** add abort signal to request options ([213b213](https://github.com/nextgis/nextgisweb_frontend/commit/213b2136612faba8b2960a466eb5c72f73ff2fd3))
* **ngw-connector:** add check for 403 ngw error ([a0069dd](https://github.com/nextgis/nextgisweb_frontend/commit/a0069dd733897a864a4450ac6dd576b0a32b14d3))
* **ngw-connector:** add getResourceIdOrError method ([b4a42e6](https://github.com/nextgis/nextgisweb_frontend/commit/b4a42e68291bfa0571efc510e7a79e15257e291a))
* **ngw-connector:** add item_extent interface ([ea56470](https://github.com/nextgis/nextgisweb_frontend/commit/ea5647005858bbea4899eed0f79ab496ecf2496f))
* **ngw-connector:** add recursive option to getChildrenOf ([b62782c](https://github.com/nextgis/nextgisweb_frontend/commit/b62782c4b33b05fc434ff2c13781a2c20becf1ca))
* **ngw-connector:** add request transform method ([4069dea](https://github.com/nextgis/nextgisweb_frontend/commit/4069dea336f9e5cf549d5955738500319802f064))
* **ngw-connector:** add static create method ([d141a1b](https://github.com/nextgis/nextgisweb_frontend/commit/d141a1bf5f5aa8693ae10c061459694cf960e07e))
* **ngw-connector:** disable transfer-encoding for node requests ([937dc9d](https://github.com/nextgis/nextgisweb_frontend/commit/937dc9dc7525c26330b0fad988aafe3a0ab58aa9))
* **ngw-connector:** disable transfer-encoding for node requests II ([1ee0692](https://github.com/nextgis/nextgisweb_frontend/commit/1ee0692096d9964e2905980f49f289f27031232a))
* **ngw-connector:** get already created connector by url only ([5487ee7](https://github.com/nextgis/nextgisweb_frontend/commit/5487ee70442bd133e061431271a334ecd13a4885))
* **ngw-connector:** handle network error ([dd555ec](https://github.com/nextgis/nextgisweb_frontend/commit/dd555ec05c94540394cf313762307296a90a8c69))
* **ngw-connector:** make library polymorphic for both node and browser ([7fa0519](https://github.com/nextgis/nextgisweb_frontend/commit/7fa05191f37c4772f0f3efcd276d5c27e86dad6a))
* **ngw-connector:** more improvement for Node ([a671057](https://github.com/nextgis/nextgisweb_frontend/commit/a671057776891f07dbbbffa95b8787acf0e1fd71))
* **ngw-connector:** new abort methods ([481988d](https://github.com/nextgis/nextgisweb_frontend/commit/481988d520a7ff882419a7677c1de5364f5af6d7))
* **ngw-connector:** new getResourceBy method ([fc355b2](https://github.com/nextgis/nextgisweb_frontend/commit/fc355b217641f0449adac0c415707091563df9a1))
* **ngw-connector:** new query option for response cache ([7f567ed](https://github.com/nextgis/nextgisweb_frontend/commit/7f567edba68eb6a7b2fbfec9a3b336e469df414e))
* **ngw-connector:** remove login logic from getUserInfo ([f0ca312](https://github.com/nextgis/nextgisweb_frontend/commit/f0ca31257a223ed32628cc83a2411e04b252164f))
* **ngw-kit:** add ability to render multilayers image adapter ([da0eef1](https://github.com/nextgis/nextgisweb_frontend/commit/da0eef170a8dfdc9f445703768208b61d6e9a1c1))
* **ngw-kit:** add addLayerOptionsPriority for createGeoJsonAdapter ([eb7db26](https://github.com/nextgis/nextgisweb_frontend/commit/eb7db2620f2bf66812ab90b03f5359c70f46ecf9))
* **ngw-kit:** add baselayers from webmap; vuetify BaseLayerSelect ([7862680](https://github.com/nextgis/nextgisweb_frontend/commit/78626807a6e9c7420ffffeba5c9a4f90fdba24b8))
* **ngw-kit:** add bbox strategy for large vector layer ([9641d20](https://github.com/nextgis/nextgisweb_frontend/commit/9641d20ed48975b59d37befad9614b27bd5594e7))
* **ngw-kit:** add bbox strategy layer preupdate event ([8156f17](https://github.com/nextgis/nextgisweb_frontend/commit/8156f17816779a76bf6ec7f3049ec52a62998bf5))
* **ngw-kit:** add BBOX+ strategy ([4d20810](https://github.com/nextgis/nextgisweb_frontend/commit/4d20810575c5b246dfadd01a5371ccd5e1b1ca1b))
* **ngw-kit:** add datetime ngw formatter ([786d2b1](https://github.com/nextgis/nextgisweb_frontend/commit/786d2b1b469bbd45a22eeaa43b367a985b3d0ca3))
* **ngw-kit:** add feature request extensions param ([9fec2dc](https://github.com/nextgis/nextgisweb_frontend/commit/9fec2dcd2a2013d35bc628d58c1994d24a7990fa))
* **ngw-kit:** add feature request srs param ([4b88e3a](https://github.com/nextgis/nextgisweb_frontend/commit/4b88e3a9614a15167efbe5f12a2649df4cfd7b93))
* **ngw-kit:** add feature to getIdentifyItems ([e08532a](https://github.com/nextgis/nextgisweb_frontend/commit/e08532ae020ef9ef2acfc2dfc552a4a92565d73c))
* **ngw-kit:** add fetchNgwLayerItems option to disable clietn filter ([ffa673c](https://github.com/nextgis/nextgisweb_frontend/commit/ffa673cd741f467374f3c630babfd4ced796f28f))
* **ngw-kit:** add identify item for speedup ngw selection ([4f751d0](https://github.com/nextgis/nextgisweb_frontend/commit/4f751d0af8b1b7973d0979fef5beaf4c5b8e17b4))
* **ngw-kit:** add new selectNgwLayerDistinct util ([eeb612f](https://github.com/nextgis/nextgisweb_frontend/commit/eeb612f622b7c9b4404e592ccb7c44b223590de8))
* **ngw-kit:** add ngw basemap suppor for url ([f4b1323](https://github.com/nextgis/nextgisweb_frontend/commit/f4b1323b04da264cae0698e48b41586e1d189bbb))
* **ngw-kit:** add NgwKit.utils.getCompanyLogo method ([301ff78](https://github.com/nextgis/nextgisweb_frontend/commit/301ff78d36b712e93fdfbd03f5c8f57dd93cbc14))
* **ngw-kit:** add parse date from ngw feature and store util ([73d5d7d](https://github.com/nextgis/nextgisweb_frontend/commit/73d5d7dc07bc9e5f6b0d55c413ede2d83ac6a8fb))
* **ngw-kit:** add polygon intersection identify util ([a378415](https://github.com/nextgis/nextgisweb_frontend/commit/a3784154fe9961f90b88e4ca11fc84a1393c99ff))
* **ngw-kit:** add postgis_layer cls adapter ([0417b13](https://github.com/nextgis/nextgisweb_frontend/commit/0417b13e0e8fbc1afb3ae3dd7456ff03e92d6483))
* **ngw-kit:** add tileNoData ngw adapter option ([162d852](https://github.com/nextgis/nextgisweb_frontend/commit/162d852cab33a40c3d5634e6915ea148c2490c15))
* **ngw-kit:** add tmsclient_layer adapter class support ([2c40bb3](https://github.com/nextgis/nextgisweb_frontend/commit/2c40bb36a0106599b2c36a5f9cd51aa247dd5345))
* **ngw-kit:** add toGeojson in ngw layer item response ([0af64ad](https://github.com/nextgis/nextgisweb_frontend/commit/0af64ad1f907996f357a2355a35597319ec4bb0a))
* **ngw-kit:** add useBasemap NgwWebmaplayerAdapter option ([cf8c491](https://github.com/nextgis/nextgisweb_frontend/commit/cf8c4918a3f0c2261f679a06dc51c82ce09b978c))
* **ngw-kit:** add webmap item method to cotrol item children order ([6387eba](https://github.com/nextgis/nextgisweb_frontend/commit/6387ebadabae7a1d2b68e2221b20eda81a7465e0))
* **ngw-kit:** calculate group NgwWebMapItem init visibility ([7483b43](https://github.com/nextgis/nextgisweb_frontend/commit/7483b438bb48ffdec4dc7b75d042afd73043fab5))
* **ngw-kit:** default WebmapLayerAdapter basemap ([12aba63](https://github.com/nextgis/nextgisweb_frontend/commit/12aba63a37fc75cbaed2ed0be478cc5172149190))
* **ngw-kit:** disable api clien filter without any case ([b2f7094](https://github.com/nextgis/nextgisweb_frontend/commit/b2f7094e1a10d4c859c66cb304993f022c2a9aeb))
* **ngw-kit:** disable default map maxBounds whole world ([f6a439d](https://github.com/nextgis/nextgisweb_frontend/commit/f6a439dde244c670994c5cb624160ffb06c3262e))
* **ngw-kit:** duplication of the server filter by the client ([0978bf7](https://github.com/nextgis/nextgisweb_frontend/commit/0978bf778bf19b5e0620902618f45fde4c607a90))
* **ngw-kit:** export createPopupContent util ([d82c165](https://github.com/nextgis/nextgisweb_frontend/commit/d82c1650bbd2e3c991c2de011b5c8fb23b575d3c))
* **ngw-kit:** export getImageAdapterOptions method ([5d7bbbc](https://github.com/nextgis/nextgisweb_frontend/commit/5d7bbbc04454db5c87f74f57136fdc9fd0d4da21))
* **ngw-kit:** extensibility increased ([2b7286d](https://github.com/nextgis/nextgisweb_frontend/commit/2b7286d7aba2551e22ea72f1329b3009893af64f))
* **ngw-kit:** features request cache option ([96d5bff](https://github.com/nextgis/nextgisweb_frontend/commit/96d5bff0852d5f63056484ec9692adb22de7f2ca))
* **ngw-kit:** handle Infinity in fetchNgwItems query limit param ([ee530cc](https://github.com/nextgis/nextgisweb_frontend/commit/ee530ccae00d142eb15b7eeca2a2bc238b8c74d8))
* **ngw-kit:** id fields as number for client filter ([4bea3ef](https://github.com/nextgis/nextgisweb_frontend/commit/4bea3ef1835467a33aff7bd949bb0a7028f2e92e))
* **ngw-kit:** improve createOnFirstShowAdapter ([fe7e721](https://github.com/nextgis/nextgisweb_frontend/commit/fe7e7215b0aa2cea90d859a749b784b1e95119c0))
* **ngw-kit:** log to get item extensions if not request param set ([aef5fdf](https://github.com/nextgis/nextgisweb_frontend/commit/aef5fdfac6a81be98b8115bea87625a83d987a67))
* **ngw-kit:** make create basemap layer adapter universal ([b17781d](https://github.com/nextgis/nextgisweb_frontend/commit/b17781df8afabd9e5353a07c94a3769390ea8591))
* **ngw-kit:** new addNgwLayer resource option for keyname or resourceId ([3881c42](https://github.com/nextgis/nextgisweb_frontend/commit/3881c427dc2ae770634605944d1207d1ec6b2b38))
* **ngw-kit:** new approach to extend adapters for any resource classes ([392b83f](https://github.com/nextgis/nextgisweb_frontend/commit/392b83fc83e764730c3b031cb03d4d74fe524842))
* **ngw-kit:** ngw error handling ([1380bb6](https://github.com/nextgis/nextgisweb_frontend/commit/1380bb6119f5c72eaf28e4f55c1def266e7c1571))
* **ngw-kit:** ngw webmap item bookmarks handler ([88b4b8c](https://github.com/nextgis/nextgisweb_frontend/commit/88b4b8cbbefbe236dd475100d2a143c0b3f1deca))
* **ngw-kit:** ngwwebmap item toggle on zoom layer range ([52abb1d](https://github.com/nextgis/nextgisweb_frontend/commit/52abb1d2fee3b2c306b9269e8287d98362ef5128))
* **ngw-kit:** NgwWebmapItem opacity ([c7846df](https://github.com/nextgis/nextgisweb_frontend/commit/c7846dff298d1d1e022cdb9258ba346f86505527))
* **ngw-kit:** prepare datetime fields to ngw ([eb814c1](https://github.com/nextgis/nextgisweb_frontend/commit/eb814c16b242a8a0fe0d26e4159db76cf1bd96d2))
* **ngw-kit:** update feature request params ([ebceeaf](https://github.com/nextgis/nextgisweb_frontend/commit/ebceeafc4ccb9f95b34ddbe7ce31436ccc0cae45))
* **ngw-kit:** update features request params on no geom ([a1f27a2](https://github.com/nextgis/nextgisweb_frontend/commit/a1f27a28fe52a8ef7076f406273d84caeecd30fc))
* **ngw-kit:** update loaded date before property filter ([cbae69e](https://github.com/nextgis/nextgisweb_frontend/commit/cbae69e4fdd5863582ae015328ce323103f04d03))
* **ngw-kit:** use abort signal in fetch requests ([fe2e5cc](https://github.com/nextgis/nextgisweb_frontend/commit/fe2e5cc1a291e7e1ea1821a8380f4f4db68ea270))
* **ngw-map:** add ngw layer from resource item object ([e9c13f5](https://github.com/nextgis/nextgisweb_frontend/commit/e9c13f5ca0c1fb00106d0aa3f944cff1c92931e1))
* **ngw-map:** add promise groups handler ([2fb6ab1](https://github.com/nextgis/nextgisweb_frontend/commit/2fb6ab152037e04fb037313140536e3e4ac8a938))
* **ngw-mapbox:** add MVT support for addNgwlayer ([50fc868](https://github.com/nextgis/nextgisweb_frontend/commit/50fc868d73ca9ab5a069994991fdcb69ac0ae7c5))
* **ngw-map:** default bounds; add mapOption for show osm baselayer ([b376198](https://github.com/nextgis/nextgisweb_frontend/commit/b376198b1b9038899a6ec46ed97e443d9f591365))
* **ngw-orm:** new updateResource conection method ([8232ddc](https://github.com/nextgis/nextgisweb_frontend/commit/8232ddc8fc5ac51ecfa50b6269663a2a745e59cc))
* **ngw-orm:** remove 3rd part libs to convers geom to wkt, use new ngw api ([dd18c38](https://github.com/nextgis/nextgisweb_frontend/commit/dd18c380283e12be0e70565577a076ea8d461ecd))
* **ngw-orm:** update VectorLayer.toTypescript ([f437527](https://github.com/nextgis/nextgisweb_frontend/commit/f4375275202790c305fba6b2620ae62b86c1e66f))
* **ngw-orm:** validate resource ([4974bf0](https://github.com/nextgis/nextgisweb_frontend/commit/4974bf0218004a394a0e036b9c7a6af65ba6a26f))
* **ngw-orm:** vector layer payload for update ([6aa85ca](https://github.com/nextgis/nextgisweb_frontend/commit/6aa85ca022a0eed425c976857bd7a37b89f64c52))
* **ngw-uplader:** save meta on upload ([376a2e5](https://github.com/nextgis/nextgisweb_frontend/commit/376a2e57195726e50669f08b9b98b11c9e5650ce))
* **ngw-uploader:** make ability to upload vector resources ([14aa7af](https://github.com/nextgis/nextgisweb_frontend/commit/14aa7af81314bca5f4e83574c8fb9b83372497bf))
* **ngw-uploader:** style resource options in upload rasetr and vector methods ([bd5103f](https://github.com/nextgis/nextgisweb_frontend/commit/bd5103f1885ce90d3d12c186c0f218bae2dda1cb))
* **ngw-uploader:** use tus for file upload ([5728627](https://github.com/nextgis/nextgisweb_frontend/commit/572862718029689a62a613893baedea3b57eb4c4))
* **ngw:** add support for `qgis_raster_style` ([e0f98c4](https://github.com/nextgis/nextgisweb_frontend/commit/e0f98c407ffec70fb3c93eda1f647356cdd523cb))
* **ngw:** conditions and nesting for filtering ngw feature layer ([90708d8](https://github.com/nextgis/nextgisweb_frontend/commit/90708d8deaaa5ce995caf6cc7f7b307592272114))
* **ngw:** option to create popup content from item ([509be03](https://github.com/nextgis/nextgisweb_frontend/commit/509be030f043719276bb464fe5f5a686cae76e21))
* **ol-map-adapter:** add map native adapterOptions parameter ([5128ce4](https://github.com/nextgis/nextgisweb_frontend/commit/5128ce4497c6d81987b7506f6500a097fe5f9095))
* **ol-map-adapter:** add position to vector adapter layers defenition ([235928f](https://github.com/nextgis/nextgisweb_frontend/commit/235928fc7ee497e5eab94bd037f343715d9839b5))
* **ol-map-adapter:** add setLayerOpacity mapAdapter and each layer methods ([0d71962](https://github.com/nextgis/nextgisweb_frontend/commit/0d71962899409203f31ff7f4fcad9e0142f6efa0))
* **ol-map-adapter:** add srs options to draw vector layer ([7a29212](https://github.com/nextgis/nextgisweb_frontend/commit/7a29212eb5636194b5cc9df0602c1fb8cbb58593))
* **ol-map-adapter:** hide and show label dynamic ([1d0e842](https://github.com/nextgis/nextgisweb_frontend/commit/1d0e84264ffabe088e8ba4488106f63d81364193))
* **ol-map-adapter:** use add layer opacity option ([33dd334](https://github.com/nextgis/nextgisweb_frontend/commit/33dd334d76a563b147548d96fa56ed9d54a318a3))
* **ol-map-adapter:** use geojson layer label calback option ([e05e1ba](https://github.com/nextgis/nextgisweb_frontend/commit/e05e1bab2568dbd31908003b77691509e96f82e2))
* **ol:** implement labelField options for OL geojson adapter ([df754ca](https://github.com/nextgis/nextgisweb_frontend/commit/df754ca43857e0ab99d925d815ffd3a186e1a98d))
* **ol:** implemented getBounds method for OlMapAdapter ([b4f93f8](https://github.com/nextgis/nextgisweb_frontend/commit/b4f93f808d0e331a33050bd7b00fd3fb900d4337))
* **ol:** labeling for circle layer paint ([6cf4f54](https://github.com/nextgis/nextgisweb_frontend/commit/6cf4f54c9e6a3b96c33e6855fc4ab874ad3f15d1))
* **paint:** add experimental paint 3d style ([25fce10](https://github.com/nextgis/nextgisweb_frontend/commit/25fce10064a2b38f8e50f92402b585956ce5b425))
* **paint:** implement of `match`-decision expression ([234195d](https://github.com/nextgis/nextgisweb_frontend/commit/234195d007965c2d2e0c3c3e23f3572f616711b9))
* **qms-kit:** add subdomains support from origin_url ([977fb6d](https://github.com/nextgis/nextgisweb_frontend/commit/977fb6d9433fd9f6511b546018996b8ddf437ed9))
* **qms-kit:** update createAdapter options interface ([e349073](https://github.com/nextgis/nextgisweb_frontend/commit/e3490730a55e69d8df396da70ec5afbfa5393657))
* **qms-kit:** use y_origin_top option ([ac9f4cb](https://github.com/nextgis/nextgisweb_frontend/commit/ac9f4cb9d252a842f11b31e3c7eccbd6e34d1387))
* **react-ngw-map:** add getContext hook to module export ([8a672b4](https://github.com/nextgis/nextgisweb_frontend/commit/8a672b4e0fb58ccdf14d69282e11a0e93640f721))
* **react:** add mapbox and ol packages ([ec5d31d](https://github.com/nextgis/nextgisweb_frontend/commit/ec5d31d7dd40a8eb9cf0794b9e15a1d289cc0764))
* **react:** add react map toggle control component ([41421e5](https://github.com/nextgis/nextgisweb_frontend/commit/41421e5d22e14432bc27d0110cf2150297520ce3))
* remove default MarkerLayerAdapter ([7596ec9](https://github.com/nextgis/nextgisweb_frontend/commit/7596ec9f86b20ce399248adc233c0a2e041da63c))
* **tree:** TreeHelper ([5e77ce9](https://github.com/nextgis/nextgisweb_frontend/commit/5e77ce9d6a8e9f71d7039fa298210e11d1a6f040))
* **url-runtime-params:** remove trailing sharp from hash ([3c0d8c7](https://github.com/nextgis/nextgisweb_frontend/commit/3c0d8c75c781b66a4752ca9c49bde7acfc231ba8))
* **util:** add arrayCompare util ([dd58235](https://github.com/nextgis/nextgisweb_frontend/commit/dd58235aecd04de213aa962e002145a65fdc2d52))
* **util:** add coord format transformer ([7d3d072](https://github.com/nextgis/nextgisweb_frontend/commit/7d3d0727cb39d3317f6d2cd60331911a1a86d36e))
* **util:** add debounce util ([c89223e](https://github.com/nextgis/nextgisweb_frontend/commit/c89223e509d79e829df2ffda086aa0ed87b30918))
* **util:** add keyInObj typescript helper ([a978aac](https://github.com/nextgis/nextgisweb_frontend/commit/a978aacd3e28a5e0cc8ff5136e442d3324d67b33))
* **util:** create typeHelpers utils ([387d5dc](https://github.com/nextgis/nextgisweb_frontend/commit/387d5dcda12e21fdef0c49d812a9543ed280b087))
* **util:** move properties filter to utils library ([175cd56](https://github.com/nextgis/nextgisweb_frontend/commit/175cd56d93380591a764e2c06c011f7f6fe919c8))
* **utils:** add `arrayCompareStrict` function ([b647b10](https://github.com/nextgis/nextgisweb_frontend/commit/b647b10f6363462261ff13df9fcefc5cb377fdac))
* **utils:** add `full` method ([39d1dee](https://github.com/nextgis/nextgisweb_frontend/commit/39d1dee32c1e5f21c079d8e8e393aa31c0794225))
* **utils:** add DebounceDecorator ([033f482](https://github.com/nextgis/nextgisweb_frontend/commit/033f4827e32a9ef9cb764e80cde6944534a5f923))
* **utils:** add debug log util ([35b2173](https://github.com/nextgis/nextgisweb_frontend/commit/35b21732aa785ad3c16d3972be439dcef8be7e6a))
* **utils:** add degrees to radian transform function ([12d0ab9](https://github.com/nextgis/nextgisweb_frontend/commit/12d0ab9cb120d0ede41c01d96e3953ce6fdcd3bd))
* **utils:** add flatten and unflatten functions ([9584ccb](https://github.com/nextgis/nextgisweb_frontend/commit/9584ccbeaa2b384ac0699c0f47be3cd97ae75d6c))
* **utils:** add function to get coordinates from bbox ([35a0d8b](https://github.com/nextgis/nextgisweb_frontend/commit/35a0d8b8bc94fba336aa32fc6ceaaac364015d78))
* **utils:** add geojson eachCoordinates util ([566aa77](https://github.com/nextgis/nextgisweb_frontend/commit/566aa77b56fab120d32408e89a9b6bdb5bd76f24))
* **utils:** add getPolygons coordinates function ([49dba46](https://github.com/nextgis/nextgisweb_frontend/commit/49dba46e498510087c5368da2fcb06cdbba6d26f))
* **utils:** add new tools ([4e534fb](https://github.com/nextgis/nextgisweb_frontend/commit/4e534fb45fb066ebeba3c586c2c448772c2df4f9))
* **utils:** add number utils ([b6b7ea5](https://github.com/nextgis/nextgisweb_frontend/commit/b6b7ea5deaa9720f9ad85e0f714a7755ffb84ca6))
* **utils:** add options to flatten ([066c09f](https://github.com/nextgis/nextgisweb_frontend/commit/066c09fce9dd21f1ddadc983a509856d09269f9c))
* **utils:** clipbord static create may throw error ([8577e78](https://github.com/nextgis/nextgisweb_frontend/commit/8577e78624f3dae0a5d73becd7c3c81d370cdfb8))
* **utils:** create universal MapControlContainer ([ce5a984](https://github.com/nextgis/nextgisweb_frontend/commit/ce5a984fd97928e1c9dda2bac81578a62a328e64))
* **utils:** deprecated helper utils ([d324e3f](https://github.com/nextgis/nextgisweb_frontend/commit/d324e3f9e0babdb10779a0add5d53bae78235086))
* **utils:** geom coordinates count ([06184f0](https://github.com/nextgis/nextgisweb_frontend/commit/06184f0d0df6db860b1f1b2cc47289c61b6f2786))
* **utils:** move some utils from ngw-kit and webmap to geom ([03ff50e](https://github.com/nextgis/nextgisweb_frontend/commit/03ff50e30d1562ad29561ad0741924b49c6aa907))
* **utils:** update string util ([68d7a05](https://github.com/nextgis/nextgisweb_frontend/commit/68d7a0593a2482c47d8a181c9e7c379b4c2e78f2))
* **vue-ngw-map:** map props priority ([8c42fb3](https://github.com/nextgis/nextgisweb_frontend/commit/8c42fb3e2f83a55b70ecdff1337f2b0c776b3d93))
* **vue:** add GeojsonLayer ([de1875b](https://github.com/nextgis/nextgisweb_frontend/commit/de1875b9f5a962d432ea00ab2e2a0a35ba6f37a9))
* **vue:** add GeojsonLayer paint param ([a2f26a8](https://github.com/nextgis/nextgisweb_frontend/commit/a2f26a8dbccae5daa3b5071e67ccc60b240c98c3))
* **vue:** add layer toggle listener for baselayerselect ([a78a687](https://github.com/nextgis/nextgisweb_frontend/commit/a78a6874814740637adee39c5813015a5d7dd6eb))
* **vue:** add load emit in VueNgwControl ([6ec5fa5](https://github.com/nextgis/nextgisweb_frontend/commit/6ec5fa587164a9de4fd8de897614286bf46f7fe7))
* **vue:** add VueNgwLayer component ([f5bf617](https://github.com/nextgis/nextgisweb_frontend/commit/f5bf6177ffb02be346584d49b3b08126a88d82b3))
* **vue:** GeojsonLayer selected model and onClick ([ca76ab8](https://github.com/nextgis/nextgisweb_frontend/commit/ca76ab877a9e48014813e36d515ae1efd7a4bc40))
* **vue:** NgwlayersList bubble with propagation ([9c7b38a](https://github.com/nextgis/nextgisweb_frontend/commit/9c7b38a5688aaa1a69e3efbcc58c99c6d4717ed9))
* **vue:** NgwLayersList ctrl key to propagation reverse ([6d5ee63](https://github.com/nextgis/nextgisweb_frontend/commit/6d5ee634b65a6064b604d6c1073d4dc471f971e8))
* **vue:** NgwLayersList propagation param ([65879c9](https://github.com/nextgis/nextgisweb_frontend/commit/65879c9f8ea141bffb4213f5e3ad590447423ddc))
* **vue:** NgwLayersList watch ngwMap change ([8496ec7](https://github.com/nextgis/nextgisweb_frontend/commit/8496ec772ec9c6998bcd1ca604d058acbea75172))
* **vues:** add onBeforeDelete hook ([833bdbf](https://github.com/nextgis/nextgisweb_frontend/commit/833bdbf836d249007d50bf95e8a370e653fcae09))
* **vue:** selection for NgwLayersList ([3ce2a7b](https://github.com/nextgis/nextgisweb_frontend/commit/3ce2a7b39ee5166ef719a718dfdc608f66b92b0f))
* **vue:** split vue-ngw-map for leaflet, ol an mapbox adapters ([bcea6c3](https://github.com/nextgis/nextgisweb_frontend/commit/bcea6c35e61f6ba2aab0b25eb30da9f5f719c92e))
* **vuetify:** allow VTree scopes for NgwLayersList ([0639026](https://github.com/nextgis/nextgisweb_frontend/commit/063902636fa1425a1dba6bce89a40b040d042387))
* **vuetify:** NgwLayersList remove layer ability ([411b5a3](https://github.com/nextgis/nextgisweb_frontend/commit/411b5a32ddf0443dccc639e7cf86fb41d08f2d0a)), closes [#CU-jzby65](https://github.com/nextgis/nextgisweb_frontend/issues/CU-jzby65)
* **vuetify:** NgwLayersList set open from ngw webmap item ([a278789](https://github.com/nextgis/nextgisweb_frontend/commit/a278789929e604059432e1a7f0967c83b3d2fee2))
* **vue:** update cache on resource store patch ([a28037a](https://github.com/nextgis/nextgisweb_frontend/commit/a28037a02a3f1f9f8935e8591f21ef7c13f6e978))
* **vue:** use vuetify tree prop to NgwLayersList selection strategy ([e1f4a95](https://github.com/nextgis/nextgisweb_frontend/commit/e1f4a95a03189f1cd50ada7dfb95fd5b4a5284aa))
* **vue:** VueNgwControl from string  kind option ([9a1a51b](https://github.com/nextgis/nextgisweb_frontend/commit/9a1a51b4ecad8f74f2bb2f54b67c34b94c4237ad))
* **vue:** VueNgwMap add onLoad event ([8dfb1b8](https://github.com/nextgis/nextgisweb_frontend/commit/8dfb1b87603af23281f73803d5fad19b6df0ef6a))
* **vue:** VueNgwMap bounds param watch ([d685f49](https://github.com/nextgis/nextgisweb_frontend/commit/d685f49d30f909b67defb2c02a19ca25b8819f2e))
* **vue:** vuex ResourceStore override delete function ability ([c31c2df](https://github.com/nextgis/nextgisweb_frontend/commit/c31c2dffeddb2687b95c1f56f752c74cfabbbb23))
* **webmap:** add `getBoundsPoly` webmap util ([d286452](https://github.com/nextgis/nextgisweb_frontend/commit/d2864528108180a41e3ace5f3b50987c770db040))
* **webmap:** add addLayer onAdded option ([880ccbb](https://github.com/nextgis/nextgisweb_frontend/commit/880ccbba94e7e0309260cce01790bd039ce3039d))
* **webmap:** add async control in correct order ([e79572c](https://github.com/nextgis/nextgisweb_frontend/commit/e79572ca8dbe3d41eefb64e9203fa16d0c9aec9e))
* **webmap:** add getControlContainer method ([827049d](https://github.com/nextgis/nextgisweb_frontend/commit/827049d00b349f7e8c5bb1d19da94b793b794829))
* **webmap:** add labelVisibility layer adapter option ([7c8ed91](https://github.com/nextgis/nextgisweb_frontend/commit/7c8ed91192d86ed09fee46799f52aad65600f11c))
* **webmap:** add map mouse move events ([c50638c](https://github.com/nextgis/nextgisweb_frontend/commit/c50638ccefad63e9b21416e922ea0d4c33fc1adf))
* **webmap:** add MapAdapter map options ([15e3c50](https://github.com/nextgis/nextgisweb_frontend/commit/15e3c50eb61c8457e9695e527274beb6cf751a6a))
* **webmap:** add setLayerPaint method ([3cadfbf](https://github.com/nextgis/nextgisweb_frontend/commit/3cadfbfac802c19ad0e981e944be69a07f548414))
* **webmap:** add special MapAdapterOptions option to MapOptions ([9785d13](https://github.com/nextgis/nextgisweb_frontend/commit/9785d13697b091de07109f12b2f08e7e255516a5))
* **webmap:** add WebMapLayers.unSelectLayers method ([99d606a](https://github.com/nextgis/nextgisweb_frontend/commit/99d606a1a3d8d9b02cb1a529084754b60cf3edca))
* **webmap:** change default behaviour of addLayer visibility option, its now true ([d0f9f0e](https://github.com/nextgis/nextgisweb_frontend/commit/d0f9f0e76b7a4195b1b7b9e5413de7f81502bfbc))
* **webmap:** change default maxZoom option to 20 ([f93bc19](https://github.com/nextgis/nextgisweb_frontend/commit/f93bc193e43b010c3b5d41e02149c68d88dfdfb5))
* **webmap:** create webmap from TileJson ([07fa33e](https://github.com/nextgis/nextgisweb_frontend/commit/07fa33ea1ae914f6cd53ef42e4453b9c76a3a357))
* **webmap:** get zoom from tilejson ([b5b6f20](https://github.com/nextgis/nextgisweb_frontend/commit/b5b6f205b86850246da29f678e6cd36c68934c5b))
* **webmap:** getZoom return number or fail ([08df46d](https://github.com/nextgis/nextgisweb_frontend/commit/08df46dd1028743e6c9596e079db19b60c209eb4))
* **webmap:** implement WebmapLayers get Attributions onlyBaselayer option ([928d351](https://github.com/nextgis/nextgisweb_frontend/commit/928d351fea9a321c178ecbb4e03a70bd9a64fc90))
* **webmap:** layer adapter waitFullLoad and crossOrigin new options ([5e2b6d2](https://github.com/nextgis/nextgisweb_frontend/commit/5e2b6d2ae1db3b48775bca7f31a85338d451d61a))
* **webmap:** make propertiesFilter async ([2eca455](https://github.com/nextgis/nextgisweb_frontend/commit/2eca455688c06edd2433e1497c8818f5b4a765ef))
* **webmap:** nesting for propertiesFilter utility ([47df80c](https://github.com/nextgis/nextgisweb_frontend/commit/47df80c305b223b440ea9203ad6bf52707555388))
* **webmap:** new addImageLayer shortcut WebMap method ([2c697eb](https://github.com/nextgis/nextgisweb_frontend/commit/2c697eb824b665dde1635365373c3af5095f5ed6))
* **webmap:** new addTileLayer shortcut WebMap method ([a209dfc](https://github.com/nextgis/nextgisweb_frontend/commit/a209dfc8b09bde6b99ebea4604a5238f40a1f911))
* **webmap:** new method getCoordFromMapClick ([ca29bd5](https://github.com/nextgis/nextgisweb_frontend/commit/ca29bd55a0cc0a7e471fa3e2a928c771b39c3260))
* **webmap:** new static method WebMap.get(id) to get webmap instance ([0caea45](https://github.com/nextgis/nextgisweb_frontend/commit/0caea451885aa5512bca37525686f03cf4c26704))
* **webmap:** paint from expressions ([fb492d1](https://github.com/nextgis/nextgisweb_frontend/commit/fb492d1bab2cbd8b64944cccd52565b24efd06aa))
* **webmap:** paint from properties filter ([64ba0f7](https://github.com/nextgis/nextgisweb_frontend/commit/64ba0f7d957c2a902691e7245276b8f78356586c))
* **webmap:** ratio in vectorlayer adapter interface ([a001a23](https://github.com/nextgis/nextgisweb_frontend/commit/a001a232e2b0e08d27116ca274725521a26d4565))
* **webmap:** remove control from promise ([314b5c1](https://github.com/nextgis/nextgisweb_frontend/commit/314b5c10168c82c3531072779ea5f3785015d6cb))
* **webmap:** update layer adapter options ([7c04879](https://github.com/nextgis/nextgisweb_frontend/commit/7c04879dc05945e7ef28cc77f8193f627fa7b303))
* **webmap:** update PropertiesFilter interface ([8ef2e3b](https://github.com/nextgis/nextgisweb_frontend/commit/8ef2e3b937204a4a7440cce231d08e35c6393114))
* **webmap:** vector layer select event ([5bc51ac](https://github.com/nextgis/nextgisweb_frontend/commit/5bc51ac9c98efa785fd34db3d5e71514f269ffd1))
* **webmap:** webmap container get set functions ([5bc309e](https://github.com/nextgis/nextgisweb_frontend/commit/5bc309e378b93615d592025acb2f8eea0419cc4f))
* **webmap:** zoomIn and zoomOut MapAdapter optional methods ([0198102](https://github.com/nextgis/nextgisweb_frontend/commit/01981023a852f8c7712395da8efead0f64221e03))


### Performance Improvements

* **leaflet:** abort image overlay request on view change ([4587532](https://github.com/nextgis/nextgisweb_frontend/commit/45875328ba48453ce5fcbe730cfa4fbd12633d2c))
* **leaflet:** abort xhr tile loading on setView ([9505841](https://github.com/nextgis/nextgisweb_frontend/commit/9505841c1b7a458b3148c457753ec4946bcd89e1))
* **leaflet:** setViewDelay for tile layer ([3712825](https://github.com/nextgis/nextgisweb_frontend/commit/371282587521961c043fff404dd9b5e474e6c2e5))
* **mapbox:** selection with PropertiesFilter ([212b052](https://github.com/nextgis/nextgisweb_frontend/commit/212b052456223774fed38156aead15b01bb947b7))
* **mapbox:** upgrade layer ordering ([125d900](https://github.com/nextgis/nextgisweb_frontend/commit/125d900e800f645701d63a1b5379b019feaaa186))
* **mapbox:** vector layer click event prevent by order ([3e42d44](https://github.com/nextgis/nextgisweb_frontend/commit/3e42d441fef0f82342406e53d8949345bba54056))
* **ngw-commector:** decrease get resource queries count ([6af4f4f](https://github.com/nextgis/nextgisweb_frontend/commit/6af4f4f4c51261c2205d59084f7c0d1e89a4d1bd))
* **ngw-connector:** getResourceByKeyname one request ([f9b6554](https://github.com/nextgis/nextgisweb_frontend/commit/f9b6554f3b7ceb1d5efcfeab09fe8ec47bebe1e3))
* **ngw-kit:** abort BBOX request on map movestart ([a985f50](https://github.com/nextgis/nextgisweb_frontend/commit/a985f507d1358cc5753db2345d3b89a04c1e1847))
* **ngw-kit:** default limit to load large vector layer data ([bcdba09](https://github.com/nextgis/nextgisweb_frontend/commit/bcdba0973fad5204bf3b067afa9cfdb692d48a99))
* **ngw-kit:** geojson adapter not blocked on data load ([1fe9df6](https://github.com/nextgis/nextgisweb_frontend/commit/1fe9df685aec00c5569e3af20194c873362b3999))
* **ngw-map:** identify only when listeners exist ([e97ad73](https://github.com/nextgis/nextgisweb_frontend/commit/e97ad730e3afa01fa36a4dc06c6acd5f66159d02))
* **ol-map-adapter:** style function for each feature ([7fc99ae](https://github.com/nextgis/nextgisweb_frontend/commit/7fc99ae96249d5d3f816abfac7b4221028459b18))
* **vuetify:** replace components gwMap param with webMapId ([e807f90](https://github.com/nextgis/nextgisweb_frontend/commit/e807f90de22cafeb4409cca11ceba863275cd542))
* **vue:** Vuetify NgwLayersList set visibility only for changed ([b7bd76c](https://github.com/nextgis/nextgisweb_frontend/commit/b7bd76c63c9338fcbbe3e9fb7ae26e61cd2b8551))
* **webmap:** addControl coner queue ([adee416](https://github.com/nextgis/nextgisweb_frontend/commit/adee416f29503b8acb3d37837ca68178de8258fa))


### types

* **ngw-connector:** rename ([85bf430](https://github.com/nextgis/nextgisweb_frontend/commit/85bf430fa9fc25f427a9861e35f267d243c26ed8))
* rename interface ([d16b4c3](https://github.com/nextgis/nextgisweb_frontend/commit/d16b4c30c63938bf76e412ae3c968ffc8424b478))


### wip

* rename VectorLayerAdapterType ([726ab7d](https://github.com/nextgis/nextgisweb_frontend/commit/726ab7dd7cd112750165a9e15c5672086cd8261a))
* **util:** move CancelablePromise to util ([a687a8f](https://github.com/nextgis/nextgisweb_frontend/commit/a687a8fe0b8389adeb2a6d6f97db330c2f60ad48))


### BREAKING CHANGES

* **ngw-connector:** The getUserInfo mehod does not emit any more login events. Only login method does this
* **vue-ngw-map:** Vue is now required as peer dependency
* **ngw-uploader:** `createInput` and `dialog` methods have been moved from the `@nextgis/ngw-uploader` to the new `@nextgis/ngw-uploader-input`
* **ngw-kit:** remove default `maxBounds` option fron ngw-kit
* **webmap:** webMap.getZoom() do not return undefined more; number or fail
* **ngw-connector:** FeatureLayerFields type is now FeatureProperties
* change GetNgwLayerItemsOptions to GetNgwItemsOptions
* **ngw-kit:** `extensions` for any ngw feature request is now empty for default
* **utils:** removed latLng from MapClickEvent, use lngLat: numner[] instead
* **webmap:** changed the default paint: the fill is semi-transparent, add stroke
* `new WebMap({ mapAdapter: new MapAdapter(), ...appOptions, mapOptions: MapOptions })` > `new WebMap(mapOptions)`
* `new NgwMap(new MapAdapter(), ngwMapOptions)` > `new NgwMap(ngwMapOptions)`
* `WebMapOptions.create` is now `true` by default
* **utils:** WebMap static property utils have been removed, import utilites from `@nextgis/webmap` library instead
* **ngw-kit:** replace `import { WebMapLayerAdapter } from @nextgis/ngw-kit` to `import { NgwWebmapLayerAdapter } from @nextgis/ngw-kit` and `import { WebMapLayerItem} from @nextgis/ngw-kit` to `import { NgwWebmapLayerItem } from @nextgis/ngw-kit`
* No more default export from `qms-kit`. You should replace `import QmsKit from "@nextgis/qms-kit"` to `import { QmsKit } from "@nextgis/qms-kit"` everywhere
* No more default export from `ngw-map`. You should replace `import NgwMap from "@nextgis/ngw-map"` to `import { NgwMap } from "@nextgis/ngw-map"` everywhere
* **webmap:** the added layer `visibility` is now `true`
* LayerAdapter option baseLayer was renamed to baselayer;
* webMap.getBaseLayers() method now return LayerAdapter, not string array of ids
* rename VectorLayerAdapter types: circle > point; fill > polygon
* **ngw-kit:** rename NgwKit.utils.getIdentifyGeoJsonParams > NgwKit.utils.getIdentifyItems
* **cancelable-promise:** Removed onCancel argument from CancelablePromise. Now you should handle catch CancelError
* code formatting rules changed to prettier 2.0 compatibility
* **webmap:** New Paint specification may cause problems with types
* `propertiesFilter` removed from `@nextgis/utils`
* **util:** CancelablePromise has been removed from ngw-connecter. Now you should do this: import {CancelablePromise} from '@nextgis/utils;'
* MARKER layer adapter has been removed. Use ddLayer('GEOJSON', {data}) instead of ddLayer('MARKER', {lngLat})
* **util:** Use xport { propertiesFilter } from '@nextgis/utils'; instead of Webmap.utils.propertiesFilter
* Сhanged approach to writing commit messages. Read [convention](https://github.com/nextgis/nextgisweb_frontend/blob/master/.github/commit-convention.md)





## [1.16.7](https://github.com/nextgis/nextgisweb_frontend/compare/v1.16.6...v1.16.7) (2023-04-21)


### Features

* **ol-map-adapter:** hide and show label dynamic ([65f30c0](https://github.com/nextgis/nextgisweb_frontend/commit/65f30c05d0cc4e40ca0272f34b55b0481b97d448))
* **qms-kit:** update createAdapter options interface ([f1e83e7](https://github.com/nextgis/nextgisweb_frontend/commit/f1e83e7f2cba2af1942c80c100344d130f9d0067))
* **webmap:** add labelVisibility layer adapter option ([298a697](https://github.com/nextgis/nextgisweb_frontend/commit/298a697f65bc5e53f6cf0ea82e688e2f3311f01d))





## [1.16.6](https://github.com/nextgis/nextgisweb_frontend/compare/v1.16.5...v1.16.6) (2023-02-09)

### Bug Fixes

- **mapbox-map-adapter:** popup on hover ([d3544e3](https://github.com/nextgis/nextgisweb_frontend/commit/d3544e3cbf9d3a8754c58d596b8f9c240141d461))

## [1.16.5](https://github.com/nextgis/nextgisweb_frontend/compare/v1.16.4...v1.16.5) (2023-02-09)

### Bug Fixes

- **leaflet-map-adapter:** return zero from getZoom ([975ec78](https://github.com/nextgis/nextgisweb_frontend/commit/975ec784366e34a8779fd6aa72c5ebfe4f2ca6c7))
- **ngw-kit:** set image adapter default nd param ([431e7b8](https://github.com/nextgis/nextgisweb_frontend/commit/431e7b8cc4c695309783775bf72280b5b7fc9d4f))
- **webmap:** toggle layer visibility ([fb8ce6a](https://github.com/nextgis/nextgisweb_frontend/commit/fb8ce6ae6981dc4719fa430b0073a205a5314327))

### Features

- **icons:** make ability ro use custom svg ([06816be](https://github.com/nextgis/nextgisweb_frontend/commit/06816bec5a16af698eda98d26e5a7da19f92ef1c))
- **vue-ngw-map:** map props priority ([4b5df0b](https://github.com/nextgis/nextgisweb_frontend/commit/4b5df0bb95df736be6438ea8bbbf13ad7f3d2222))
- **webmap:** make propertiesFilter async ([f21336b](https://github.com/nextgis/nextgisweb_frontend/commit/f21336b0e734c26d7dc171b49dd7788b33661402))

## [1.16.4](https://github.com/nextgis/nextgisweb_frontend/compare/v1.16.3...v1.16.4) (2022-09-21)

### Bug Fixes

- **ngw-map:** correct ngw:select event data for raster layer ([8af8eeb](https://github.com/nextgis/nextgisweb_frontend/commit/8af8eeb0ef64002e786603623d8fa2868374fff5))

## [1.16.3](https://github.com/nextgis/nextgisweb_frontend/compare/v1.16.2...v1.16.3) (2022-09-16)

### Features

- **ngw-kit:** add postgis_layer cls adapter ([ce50b85](https://github.com/nextgis/nextgisweb_frontend/commit/ce50b85af31802e3abea59686786205a7cc261c4))

## [1.16.2](https://github.com/nextgis/nextgisweb_frontend/compare/v1.16.1...v1.16.2) (2022-09-15)

### Bug Fixes

- **ngw-connector:** make login on connect ([a1c414d](https://github.com/nextgis/nextgisweb_frontend/commit/a1c414d3fd49cf407e95dd777145c751d42bb6e6))

### Features

- **ngw-connector:** remove login logic from getUserInfo ([2ee3f29](https://github.com/nextgis/nextgisweb_frontend/commit/2ee3f29a6a694b73fe5e24ab46147aea974761ab))

### BREAKING CHANGES

- **ngw-connector:** The getUserInfo mehod does not emit any more login events. Only login method does this

## [1.16.1](https://github.com/nextgis/nextgisweb_frontend/compare/v1.16.0...v1.16.1) (2022-09-03)

### Bug Fixes

- **mapbox-map-adapter:** remove type prop frm native paint ([786e5a2](https://github.com/nextgis/nextgisweb_frontend/commit/786e5a2c280c55e7bfa6a1b257fc52cb2deaa3e1))
- **mapboxgl-map-adapter:** parse mapAdapterOptions ([8693a3c](https://github.com/nextgis/nextgisweb_frontend/commit/8693a3c00ce22da27cdb6f48b0ee977c33980e69))

### Features

- **mapboxgl-map-adapter:** set maxBounds init map option ([c90447a](https://github.com/nextgis/nextgisweb_frontend/commit/c90447aea7e7adbc13a827c9f5517040012970f8))
- move getIdentifyRadius from ngw-map to utils package ([40d1103](https://github.com/nextgis/nextgisweb_frontend/commit/40d1103fd658ed6ffc7f530d47e36f569ad33ba4))

# [1.16.0](https://github.com/nextgis/nextgisweb_frontend/compare/v1.15.1...v1.16.0) (2022-08-28)

### Features

- **cesium:** add heightOffset geojson option ([caa9626](https://github.com/nextgis/nextgisweb_frontend/commit/caa9626457d28265ca169e97e006a23f9d6e452e))
- improve geojson adapter multiselect ([30a3223](https://github.com/nextgis/nextgisweb_frontend/commit/30a32237411b60d03246bdc8efe292295ffcef44))
- **paint:** add experimental paint 3d style ([74ddd65](https://github.com/nextgis/nextgisweb_frontend/commit/74ddd65d72fdd5539868d27da58a949ea26cd365))

## [1.15.1](https://github.com/nextgis/nextgisweb_frontend/compare/v1.15.0...v1.15.1) (2022-08-02)

### chore

- **vue-ngw-map:** update dependencies ([1f2b688](https://github.com/nextgis/nextgisweb_frontend/commit/1f2b68836c1e3e367bdb1a8c2ff3652e704aae99))

### Features

- **ngw-connector:** add request transform method ([13ec477](https://github.com/nextgis/nextgisweb_frontend/commit/13ec4773aac88b6dc5880727241f3b04ef31fac0))

### BREAKING CHANGES

- **vue-ngw-map:** Vue is now required as peer dependency

# [1.15.0](https://github.com/nextgis/nextgisweb_frontend/compare/v1.14.0...v1.15.0) (2022-07-27)

### Features

- **mapbox-map-adapter:** set opacity with native paint ([c227ee3](https://github.com/nextgis/nextgisweb_frontend/commit/c227ee32cb6656cdc3f2c4086b373b49e28245ca))
- **mapbox-map-adapter:** use direct mapAdapteOptions style ([89cd703](https://github.com/nextgis/nextgisweb_frontend/commit/89cd70338f3a75748966017b5f1935f8c992bf56))

# [1.14.0](https://github.com/nextgis/nextgisweb_frontend/compare/v1.13.8...v1.14.0) (2022-07-05)

**Note:** Version bump only for package root

## [1.13.8](https://github.com/nextgis/nextgisweb_frontend/compare/v1.13.7...v1.13.8) (2022-06-25)

### Features

- **mapbox-map-adapter:** MVT match paint ([068fe38](https://github.com/nextgis/nextgisweb_frontend/commit/068fe38b29d453a2710df7aa0c35d9ea697be62e))

## [1.13.7](https://github.com/nextgis/nextgisweb_frontend/compare/v1.13.6...v1.13.7) (2022-06-15)

### Features

- **ngw-mapbox:** add MVT support for addNgwlayer ([21f695e](https://github.com/nextgis/nextgisweb_frontend/commit/21f695e0f9a150b66a8c492c5bf30d31b1e21afb))

## [1.13.6](https://github.com/nextgis/nextgisweb_frontend/compare/v1.13.5...v1.13.6) (2022-06-05)

### Features

- **mapobxgl-map-adapter:** improve map initializing ([abb4916](https://github.com/nextgis/nextgisweb_frontend/commit/abb49168b8706e6759368960f2e4d5543c1b78b3))

## [1.13.5](https://github.com/nextgis/nextgisweb_frontend/compare/v1.13.4...v1.13.5) (2022-05-31)

**Note:** Version bump only for package root

## [1.13.4](https://github.com/nextgis/nextgisweb_frontend/compare/v1.13.3...v1.13.4) (2022-05-31)

### Features

- **ngw-connector:** new abort methods ([fb42878](https://github.com/nextgis/nextgisweb_frontend/commit/fb42878b207c6cb53a3636456de44375678966a9))

## [1.13.3](https://github.com/nextgis/nextgisweb_frontend/compare/v1.13.2...v1.13.3) (2022-05-31)

**Note:** Version bump only for package root

## [1.13.2](https://github.com/nextgis/nextgisweb_frontend/compare/v1.13.1...v1.13.2) (2022-05-30)

### Features

- **nglog:** add eachLog option ([19e17c9](https://github.com/nextgis/nextgisweb_frontend/commit/19e17c929c8d896f04eae5f3ad7fd6cfe30fed7f))
- **ngw-connector:** disable transfer-encoding for node requests ([c3ab8e9](https://github.com/nextgis/nextgisweb_frontend/commit/c3ab8e9c296fbc0f809637ed591af97d865a327b))
- **ngw-connector:** disable transfer-encoding for node requests II ([a68c416](https://github.com/nextgis/nextgisweb_frontend/commit/a68c41665a3df49c2d371783f57c1fb53193c816))
- **ngw-kit:** use abort signal in fetch requests ([c68a8f1](https://github.com/nextgis/nextgisweb_frontend/commit/c68a8f1223806ea1820428566d7b7fa6a7cb97a2))

## [1.13.1](https://github.com/nextgis/nextgisweb_frontend/compare/v1.13.0...v1.13.1) (2022-05-13)

### Bug Fixes

- **ngw-kit:** remove forgotten log ([5b4eaec](https://github.com/nextgis/nextgisweb_frontend/commit/5b4eaecd8d63e9367e6d69013498133d09533bef))

# [1.13.0](https://github.com/nextgis/nextgisweb_frontend/compare/v1.12.1...v1.13.0) (2022-05-13)

### Features

- **webmap:** add MapAdapter map options ([a6b48a4](https://github.com/nextgis/nextgisweb_frontend/commit/a6b48a499122e184ec01ad626c97f6f48b7e3984))

## [1.12.1](https://github.com/nextgis/nextgisweb_frontend/compare/v1.12.0...v1.12.1) (2022-04-21)

### Bug Fixes

- **ngw-connector:** getResource cache when keyname ([b893433](https://github.com/nextgis/nextgisweb_frontend/commit/b893433ac58ee4564162ffd241098fa9cccb79d5))
- **ngw-kit:** getIdentifyItems multiple ([fb058d1](https://github.com/nextgis/nextgisweb_frontend/commit/fb058d1ec4bca530c4908edf2039eb370d07af44))

### Features

- **logging:** add logging package ([c4b72a6](https://github.com/nextgis/nextgisweb_frontend/commit/c4b72a6173b47281eb511cf72fda3fb17cec1b27))
- **logging:** add new options ([43e5593](https://github.com/nextgis/nextgisweb_frontend/commit/43e559325cd5c26a39a9df952eb3ee3bfe00bd0d))
- **nglog:** add session and duration fields ([0d76784](https://github.com/nextgis/nextgisweb_frontend/commit/0d76784280081c818d9858a6070073b18f1b90c2))
- **ngw-connector:** add abort signal to request options ([34af90e](https://github.com/nextgis/nextgisweb_frontend/commit/34af90e1af1dca1e03304e21dde4dac81dd06149))
- **ngw-connector:** add recursive option to getChildrenOf ([18b9832](https://github.com/nextgis/nextgisweb_frontend/commit/18b9832edde4d9e0ed36b1371cc73d318e120453))
- **ngw-kit:** disable api clien filter without any case ([8a41394](https://github.com/nextgis/nextgisweb_frontend/commit/8a413945ba6673027ab7f1d53f5e71e72c8fb6b3))
- **ngw-kit:** id fields as number for client filter ([b49e818](https://github.com/nextgis/nextgisweb_frontend/commit/b49e8189485bf1f6067b987e7532e83674b6d6d1))
- **webmap:** add map mouse move events ([2a2eba3](https://github.com/nextgis/nextgisweb_frontend/commit/2a2eba3c2a582093386189106d3bb456c5eb85c0))

# [1.12.0](https://github.com/nextgis/nextgisweb_frontend/compare/v1.11.10...v1.12.0) (2022-03-05)

### Bug Fixes

- **mapboxgl-map-adapter:** remove image source on layer remove ([416a181](https://github.com/nextgis/nextgisweb_frontend/commit/416a1815550391fecc108564a76a324d18421a33))
- **ngw-kit:** remove duplicates from a query with filter by ANY condition ([95ecce5](https://github.com/nextgis/nextgisweb_frontend/commit/95ecce5135a9bd534287ea1925a959fdf4edbd20))

### Features

- **mapbox-map-adapter:** upgrade maplibre to 2.x.x ([f322c96](https://github.com/nextgis/nextgisweb_frontend/commit/f322c964538c75655178c96524a514f1765c2f91))
- **ngw-kit:** add ability to render multilayers image adapter ([4aa5c6e](https://github.com/nextgis/nextgisweb_frontend/commit/4aa5c6e0aa56134600cfae7b43721f87b037060b))
- **ngw-kit:** add polygon intersection identify util ([7686231](https://github.com/nextgis/nextgisweb_frontend/commit/7686231f10fb0cd258946187a0e1dc80bb5306f8))
- **ngw-kit:** export getImageAdapterOptions method ([2cd5969](https://github.com/nextgis/nextgisweb_frontend/commit/2cd5969b83ad55b039a14df091bcb2a100c28777))
- **react-ngw-map:** add getContext hook to module export ([d6ff2e1](https://github.com/nextgis/nextgisweb_frontend/commit/d6ff2e1967068ed3707c3debd610e62af82ef4b9))
- **react:** add mapbox and ol packages ([1151da6](https://github.com/nextgis/nextgisweb_frontend/commit/1151da6ed36e772fbe94f028bbd2583c8fbf375c))
- **react:** add react map toggle control component ([95a9639](https://github.com/nextgis/nextgisweb_frontend/commit/95a9639fb39d0a6dcf9db9d647d22f1bcbd0acfa))
- **webmap:** add addLayer onAdded option ([212b7b0](https://github.com/nextgis/nextgisweb_frontend/commit/212b7b082e4ed6a4bec6dd96c7d63d595bbc6743))

## [1.11.10](https://github.com/nextgis/nextgisweb_frontend/compare/v1.11.9...v1.11.10) (2022-01-20)

### Features

- add react-ngw-leaflet library ([0ec1804](https://github.com/nextgis/nextgisweb_frontend/commit/0ec180452e2bda2f89d57e49d7a6630b89b205c1))
- **ngw-kit:** add fetchNgwLayerItems option to disable clietn filter ([f46e2c3](https://github.com/nextgis/nextgisweb_frontend/commit/f46e2c3298b3c30fb21b9174b4d502785ff526bf))

## [1.11.9](https://github.com/nextgis/nextgisweb_frontend/compare/v1.11.8...v1.11.9) (2022-01-18)

### Bug Fixes

- **ngw-kit:** fetchNgwLayerItems client filter ([61eaf9f](https://github.com/nextgis/nextgisweb_frontend/commit/61eaf9f1f9f4310d3e88eb338370dc9e6b5560f3))

## [1.11.8](https://github.com/nextgis/nextgisweb_frontend/compare/v1.11.7...v1.11.8) (2022-01-18)

### Features

- **ngw-kit:** add new selectNgwLayerDistinct util ([cf1ee23](https://github.com/nextgis/nextgisweb_frontend/commit/cf1ee23e3cc7ddb401e22035710ee0d272c51096))
- **ngw-uplader:** save meta on upload ([3f4ec99](https://github.com/nextgis/nextgisweb_frontend/commit/3f4ec99b8986833970516de3c14c35c4cfcc8986))

## [1.11.7](https://github.com/nextgis/nextgisweb_frontend/compare/v1.11.6...v1.11.7) (2022-01-11)

### Bug Fixes

- **mapbox-map-adapter:** point paint stroke color ([4b982de](https://github.com/nextgis/nextgisweb_frontend/commit/4b982de5876b2019f72ecadc1329b2ca286aae32))

## [1.11.6](https://github.com/nextgis/nextgisweb_frontend/compare/v1.11.5...v1.11.6) (2022-01-06)

### Bug Fixes

- **ngw-uploader:** unification of resource createion options ([a3a3773](https://github.com/nextgis/nextgisweb_frontend/commit/a3a3773f3d42fdcffeea1da0298b302a99082280))

## [1.11.5](https://github.com/nextgis/nextgisweb_frontend/compare/v1.11.4...v1.11.5) (2022-01-05)

**Note:** Version bump only for package root

## [1.11.4](https://github.com/nextgis/nextgisweb_frontend/compare/v1.11.3...v1.11.4) (2022-01-05)

### Bug Fixes

- **ngw-uploader:** fixUrlStr for tus uploader ([db32e16](https://github.com/nextgis/nextgisweb_frontend/commit/db32e16ee7b4d09fe8910da6733dc3a210e1c4ab))

### Features

- **ngw-uploader:** style resource options in upload rasetr and vector methods ([776a183](https://github.com/nextgis/nextgisweb_frontend/commit/776a183cf5a0028d855a04acf6fcff6598db7ec8))

## [1.11.3](https://github.com/nextgis/nextgisweb_frontend/compare/v1.11.2...v1.11.3) (2022-01-03)

### Bug Fixes

- **ngw-uploader:** fix createGroup helper method ([6ee71e1](https://github.com/nextgis/nextgisweb_frontend/commit/6ee71e15a0fb1b405a1a9c585b0ab6b81ecab473))

## [1.11.2](https://github.com/nextgis/nextgisweb_frontend/compare/v1.11.1...v1.11.2) (2021-12-20)

### Features

- **ngw-uploader:** use tus for file upload ([2371477](https://github.com/nextgis/nextgisweb_frontend/commit/2371477115637dbd41b2d331f910212b00a33ee5))

## [1.11.1](https://github.com/nextgis/nextgisweb_frontend/compare/v1.11.0...v1.11.1) (2021-12-19)

**Note:** Version bump only for package root

# [1.11.0](https://github.com/nextgis/nextgisweb_frontend/compare/v1.10.0...v1.11.0) (2021-12-19)

### Bug Fixes

- **ngw-kit:** NgwWebmapLayerAdapter constuctor options ([2122b7d](https://github.com/nextgis/nextgisweb_frontend/commit/2122b7d3017bd896fa9c6aac204914cf2e603f39))
- **ngw-kit:** NgwWebMapLayerAdapter exent constrained ([eedbaeb](https://github.com/nextgis/nextgisweb_frontend/commit/eedbaeb79c13d9774c30a3dc2837e33d04328807))
- **ol-map-adapter:** geojson labelField only for string ([afa2c93](https://github.com/nextgis/nextgisweb_frontend/commit/afa2c938e2d0efce99d6ea6d990d1a59e77e9168))
- **ol-map-adapter:** label type for geojson adapter ([f50ceb0](https://github.com/nextgis/nextgisweb_frontend/commit/f50ceb062ffaf13cc76bbea7dc00b99b45908020))

### Features

- **leaflet-map-adapter:** setMinZoom on maxExtent ([56cf3b6](https://github.com/nextgis/nextgisweb_frontend/commit/56cf3b6eed50f9b6d8c78a21e733eb015bd67712))
- **ngw-uploader:** make ability to upload vector resources ([393f0c0](https://github.com/nextgis/nextgisweb_frontend/commit/393f0c0c92fed7da88f9009efd6faf44be912627))
- **ol-map-adapter:** use geojson layer label calback option ([a849ec7](https://github.com/nextgis/nextgisweb_frontend/commit/a849ec7012d04709ebec00bc4a40a90691b7855c))

### BREAKING CHANGES

- **ngw-uploader:** `createInput` and `dialog` methods have been moved from the `@nextgis/ngw-uploader` to the new `@nextgis/ngw-uploader-input`

# [1.10.0](https://github.com/nextgis/nextgisweb_frontend/compare/v1.9.7...v1.10.0) (2021-11-30)

### Features

- **webmap:** add setLayerPaint method ([b1ddac5](https://github.com/nextgis/nextgisweb_frontend/commit/b1ddac5140670aba4f40f0861d6792065653c508))

## [1.9.7](https://github.com/nextgis/nextgisweb_frontend/compare/v1.9.6...v1.9.7) (2021-11-19)

### Features

- **ngw-kit:** add useBasemap NgwWebmaplayerAdapter option ([e4716b1](https://github.com/nextgis/nextgisweb_frontend/commit/e4716b102c5bd289574d12908e9bb2da49807161))

## [1.9.6](https://github.com/nextgis/nextgisweb_frontend/compare/v1.9.5...v1.9.6) (2021-11-18)

### Bug Fixes

- **ngw-kit:** NgwWebmapItem max min zoom calculate ([5f1360f](https://github.com/nextgis/nextgisweb_frontend/commit/5f1360f37460a08adae45122e88ea21db74585e8))

## [1.9.5](https://github.com/nextgis/nextgisweb_frontend/compare/v1.9.4...v1.9.5) (2021-11-18)

### Bug Fixes

- **ngw-map:** return default map bounds ([77b57fc](https://github.com/nextgis/nextgisweb_frontend/commit/77b57fcfbb49aa1d1d261c9d6bf67be85cddfe1f))

## [1.9.4](https://github.com/nextgis/nextgisweb_frontend/compare/v1.9.3...v1.9.4) (2021-11-16)

### Bug Fixes

- **leafelt-map-adapter:** selected layer click event param ([751427a](https://github.com/nextgis/nextgisweb_frontend/commit/751427ac854a940b4d7caccb4ad602fab89133ac))

### Features

- **cache:** add namespaces support ([5426fa6](https://github.com/nextgis/nextgisweb_frontend/commit/5426fa63e7cc89d79824a3d0ef38881511534bf9))
- **ol-map-adapter:** add map native adapterOptions parameter ([3368e27](https://github.com/nextgis/nextgisweb_frontend/commit/3368e2750ab1701aa914c1c288c89f5364ea029e))

## [1.9.3](https://github.com/nextgis/nextgisweb_frontend/compare/v1.9.2...v1.9.3) (2021-11-05)

### Bug Fixes

- **ngw-сщттусещк:** resource search query parent_id param ([06d44d7](https://github.com/nextgis/nextgisweb_frontend/commit/06d44d776cd222f75b01f59d929a25c494234f9a))
- **ngw-connector:** clean cache on resource delete ([0816107](https://github.com/nextgis/nextgisweb_frontend/commit/0816107542757838811a7ed9b9e814e51912254c))
- **ngw-kit:** fix like and ilike filter requests ([911f7e3](https://github.com/nextgis/nextgisweb_frontend/commit/911f7e35159b4dbe171177aa3ab014b1d505fbce))

### Features

- **ngw-kit:** disable default map maxBounds whole world ([9bd643f](https://github.com/nextgis/nextgisweb_frontend/commit/9bd643ff21a4a872236c63b105f764a859fe841c))

### BREAKING CHANGES

- **ngw-kit:** remove default `maxBounds` option fron ngw-kit

## [1.9.2](https://github.com/nextgis/nextgisweb_frontend/compare/v1.9.1...v1.9.2) (2021-10-26)

**Note:** Version bump only for package root

## [1.9.1](https://github.com/nextgis/nextgisweb_frontend/compare/v1.9.0...v1.9.1) (2021-10-25)

### Features

- **ngw-kit:** add bbox strategy layer preupdate event ([a3e2b93](https://github.com/nextgis/nextgisweb_frontend/commit/a3e2b93b729e361546b030b9d865dbcf66b58101))

# [1.9.0](https://github.com/nextgis/nextgisweb_frontend/compare/v1.8.5...v1.9.0) (2021-10-23)

### Bug Fixes

- **ngw-kit:** do not load BBOX out of min-max zoom range ([9346932](https://github.com/nextgis/nextgisweb_frontend/commit/93469329b210f9721f1739830cbb5095df9db9d8))

### Features

- add BBOX+ strategy; extends options for setView ([88e9d09](https://github.com/nextgis/nextgisweb_frontend/commit/88e9d092bcc3615b99bad13d175f62be3ff73725))
- **ngw-kit:** add BBOX+ strategy ([a954e20](https://github.com/nextgis/nextgisweb_frontend/commit/a954e20e93f74cc60f1abd4b3af77eef7a0a57bb))
- **webmap:** getZoom return number or fail ([accc46a](https://github.com/nextgis/nextgisweb_frontend/commit/accc46a53d1a074b32d4ef5aa41ca2f9df07caaf))

### BREAKING CHANGES

- **webmap:** webMap.getZoom() do not return undefined more; number or fail

## [1.8.5](https://github.com/nextgis/nextgisweb_frontend/compare/v1.8.4...v1.8.5) (2021-10-21)

### Bug Fixes

- **ngw-ol:** layer min-max zoom options ([e59861b](https://github.com/nextgis/nextgisweb_frontend/commit/e59861b491cb3aea418872bf038c65fc4848a694))

## [1.8.4](https://github.com/nextgis/nextgisweb_frontend/compare/v1.8.3...v1.8.4) (2021-10-21)

### Features

- **ngw-kit:** ngwwebmap item toggle on zoom layer range ([f7c4e42](https://github.com/nextgis/nextgisweb_frontend/commit/f7c4e42fe323f9e4941dbc37893b3beb2ccd7751))

## [1.8.3](https://github.com/nextgis/nextgisweb_frontend/compare/v1.8.2...v1.8.3) (2021-10-12)

### Bug Fixes

- **ngw-kit:** make async onFirstShowAdapter hide and show methods ([e5d43b6](https://github.com/nextgis/nextgisweb_frontend/commit/e5d43b6156cd961619908a9100e204c36d42bcb0))

## [1.8.2](https://github.com/nextgis/nextgisweb_frontend/compare/v1.8.1...v1.8.2) (2021-10-05)

### Bug Fixes

- **leaflet-map-adapter:** add getBounds validation ([e9657a2](https://github.com/nextgis/nextgisweb_frontend/commit/e9657a2cbb5a9b4db017c8ed4bdcccb2fad54676))
- **leaflet-map-adapter:** popup content height ([4072c3c](https://github.com/nextgis/nextgisweb_frontend/commit/4072c3c12becf1dd2d537844a5046e670e6718be))
- **webmap:** layer upadate is async ([764eb9c](https://github.com/nextgis/nextgisweb_frontend/commit/764eb9ce199d6062caf6152392ff4be26c940e91))

### Features

- **utils:** add options to flatten ([53a182c](https://github.com/nextgis/nextgisweb_frontend/commit/53a182c13f5f874f2521ac9c2a728f5fc7dff96a))
- **vue:** add load emit in VueNgwControl ([ff00a1a](https://github.com/nextgis/nextgisweb_frontend/commit/ff00a1a154317e9ca6d923e7ef8346ae75bd56ff))

## [1.8.1](https://github.com/nextgis/nextgisweb_frontend/compare/v1.8.0...v1.8.1) (2021-09-23)

### Features

- **ngw-kit:** NgwWebmapItem opacity ([98793f3](https://github.com/nextgis/nextgisweb_frontend/commit/98793f32191a113f1883fa5ddc96133aa7360c57))

# [1.8.0](https://github.com/nextgis/nextgisweb_frontend/compare/v1.7.0...v1.8.0) (2021-09-22)

### Bug Fixes

- **webmap:** hide the rest when base layer showing ([1641f1b](https://github.com/nextgis/nextgisweb_frontend/commit/1641f1b2742aae7452e368b1b8312510037f7fa2))

### Features

- add nativeOptions for alladdLayer adapter methods ([c99d06e](https://github.com/nextgis/nextgisweb_frontend/commit/c99d06e35c5884b5969b281c98bd3742d6f427ef))

# [1.7.0](https://github.com/nextgis/nextgisweb_frontend/compare/v1.6.0...v1.7.0) (2021-09-16)

### Features

- **leaflet-map-adapter:** add position to vector adapter layers definition ([61cb7a5](https://github.com/nextgis/nextgisweb_frontend/commit/61cb7a591ed3ececcabed710abf1e0aec6708c1b))
- **ol-map-adapter:** add position to vector adapter layers defenition ([bd6fd4d](https://github.com/nextgis/nextgisweb_frontend/commit/bd6fd4d0e65f8a2dd1794813dafb9cf04931019b))

# [1.6.0](https://github.com/nextgis/nextgisweb_frontend/compare/v1.5.1...v1.6.0) (2021-09-09)

### Features

- **webmap:** new addImageLayer shortcut WebMap method ([a0e452c](https://github.com/nextgis/nextgisweb_frontend/commit/a0e452ccc980440c3a2b563bf8efb73f961f2ff8))
- **webmap:** new addTileLayer shortcut WebMap method ([421198a](https://github.com/nextgis/nextgisweb_frontend/commit/421198a0181b8c817e3ed7736d0734f143de3eeb))

## [1.5.1](https://github.com/nextgis/nextgisweb_frontend/compare/v1.5.0...v1.5.1) (2021-09-06)

### Bug Fixes

- **ol-map-adapter:** do not return nothing from poinermove cb ([62b9aff](https://github.com/nextgis/nextgisweb_frontend/commit/62b9aff0a3b93fedb83d33fa770e77c407412a32))
- **ol-map-adapter:** geojson adapter style function type detection ([b731e04](https://github.com/nextgis/nextgisweb_frontend/commit/b731e04977529a30515dbb86dad537f76ecc7fe3))

### Features

- **cesium-map-adapter:** remove camera inertion ([45924fc](https://github.com/nextgis/nextgisweb_frontend/commit/45924fcb8622aabab777d643278fd543f672b918))
- **clipboard:** on static copy return operation status ([251d722](https://github.com/nextgis/nextgisweb_frontend/commit/251d722f29a3d0e2d672f258412bf9b7a901a59f))
- **vue:** add layer toggle listener for baselayerselect ([4b5fa94](https://github.com/nextgis/nextgisweb_frontend/commit/4b5fa94e6a718255c8721c4fcc1d4ebb08a7ca4b))
- **webmap:** change default maxZoom option to 20 ([11d2e99](https://github.com/nextgis/nextgisweb_frontend/commit/11d2e99fcc53976cfb00acc4b5d711cdf2e28fc3))

# [1.5.0](https://github.com/nextgis/nextgisweb_frontend/compare/v1.4.0...v1.5.0) (2021-08-19)

### Features

- **leaflet-map-adapter:** change geojson layer opacity ([3d75fb2](https://github.com/nextgis/nextgisweb_frontend/commit/3d75fb2f20d0759839dcaa7650c10740a1f35d22))
- **mapboxgl-map-adapter:** add setLayerOpacity methods ([6d18193](https://github.com/nextgis/nextgisweb_frontend/commit/6d18193b617a42ad50640ec659aa755962954e1b))
- **ol-map-adapter:** add setLayerOpacity mapAdapter and each layer methods ([b291921](https://github.com/nextgis/nextgisweb_frontend/commit/b2919210d44be4f6cf5b00d8e7fa735b98961702))

# [1.4.0](https://github.com/nextgis/nextgisweb_frontend/compare/v1.3.0...v1.4.0) (2021-08-17)

### Bug Fixes

- **cesium-map-adapter:** update geojson adapter ([a964c45](https://github.com/nextgis/nextgisweb_frontend/commit/a964c453b3eee87341e6f24f4df29843f41d9fb6))
- **item:** protect tree children arrays from modiffy ([8cdf728](https://github.com/nextgis/nextgisweb_frontend/commit/8cdf7281c0efbea522e2663846cfd396d65d6c5b))
- **leaflet-map-adapter:** repain unSelectOnSecondClick ([c2c0cab](https://github.com/nextgis/nextgisweb_frontend/commit/c2c0cab0302dc80fc776b9f27c778f18de148c77))
- **mapbox-gl-js:** fix for babel build ([099b024](https://github.com/nextgis/nextgisweb_frontend/commit/099b02413c142f192e5d69beb4a7f6462b17990e))
- **mapboxgl-map-adapter:** disable unselect on label hover out ([8b330ec](https://github.com/nextgis/nextgisweb_frontend/commit/8b330ec3cd63b3dea4c2b110d5530fe29b512bd6))
- **mapboxgl-map-adapter:** fix onSelect event ([c5c5369](https://github.com/nextgis/nextgisweb_frontend/commit/c5c5369767046ca1bac52b1ce21a598f28b8c9e5))
- **mapboxgl-map-adapter:** geojson addlayer protected methods ([cd97194](https://github.com/nextgis/nextgisweb_frontend/commit/cd971940fea380ee8b25e4f7684c207ad2382aed))
- **mapboxgl-map-adapter:** repair unselectOnSecondClick ([c484589](https://github.com/nextgis/nextgisweb_frontend/commit/c4845897458d9da73a37ecd57879d038103f3f57))
- **mapboxgl-map-adapter:** select features by propertiesfilter improve ([ba0cf64](https://github.com/nextgis/nextgisweb_frontend/commit/ba0cf64c46611051fa0258525b9342d1a7832b65))
- **ol-map-adapter:** repair unselect on second click ([a85d87c](https://github.com/nextgis/nextgisweb_frontend/commit/a85d87cbf7ad8f19caa8212d532d51a3dd886bd6))

### Features

- **dom:** add new options o loadScript function ([0b62145](https://github.com/nextgis/nextgisweb_frontend/commit/0b62145ae19923956a267b87e01fe4200dff222e))
- **mapboxgl-map-adapter:** implement labelOnHover option ([b0f7507](https://github.com/nextgis/nextgisweb_frontend/commit/b0f75075fdbbc3d7a8cceb6ff329a1e629ac169e))
- **mapboxgl-map-adapter:** label on hover improve ([6e946ff](https://github.com/nextgis/nextgisweb_frontend/commit/6e946ff16a04c7ee45fd06f565f6207619f8ea70))
- **webmap:** add WebMapLayers.unSelectLayers method ([2e479ce](https://github.com/nextgis/nextgisweb_frontend/commit/2e479ceb547c99f2e1c0cc30c08c435e61298b6d))

# [1.3.0](https://github.com/nextgis/nextgisweb_frontend/compare/v1.2.8...v1.3.0) (2021-08-06)

### Bug Fixes

- **ngw-connector:** remove caching for update put request ([0a7f621](https://github.com/nextgis/nextgisweb_frontend/commit/0a7f621538f6ed6ff3150d4c1589ae70a5a7dd14))
- **webmap:** disable experimental left and right control positions ([c8c6fb7](https://github.com/nextgis/nextgisweb_frontend/commit/c8c6fb73c33985b19ecfc908f7d25d6a2f23d778))

### Features

- improve popup, add new options, ol support ([75e73fa](https://github.com/nextgis/nextgisweb_frontend/commit/75e73faac7f393d0c62f9966786da78c7f54c039))
- **mapbox-gl-js:** improve popup ([31694bc](https://github.com/nextgis/nextgisweb_frontend/commit/31694bc94aebb53eff3ff2422b148cd956f5166b))
- **ol-map-adapter:** add srs options to draw vector layer ([6a76486](https://github.com/nextgis/nextgisweb_frontend/commit/6a76486e75bd6a6fb5e00a45b0815f3a27aba03e))
- **webmap:** add getControlContainer method ([26a51bc](https://github.com/nextgis/nextgisweb_frontend/commit/26a51bc53c2f2a7219ed05a4ef4d6b3eaab03560))

## [1.2.8](https://github.com/nextgis/nextgisweb_frontend/compare/v1.2.7...v1.2.8) (2021-07-27)

### Bug Fixes

- **leaflet-map-adapter:** geojson selection ([1022e71](https://github.com/nextgis/nextgisweb_frontend/commit/1022e71d46f5513f0ff3a60f4be7d96a84ff4f15))

## [1.2.7](https://github.com/nextgis/nextgisweb_frontend/compare/v1.2.6...v1.2.7) (2021-07-26)

### Bug Fixes

- **ngw-kit:** createGeojsonAdapter propertiesFilter ([8beacb0](https://github.com/nextgis/nextgisweb_frontend/commit/8beacb0b0f2f8599c73be934fadcf2bae5ab5f85))
- **ngw-kit:** duplication of the server filter by the client ([3561426](https://github.com/nextgis/nextgisweb_frontend/commit/3561426999cd58bceed008e974caeb9f0b8f5e2a))

### Features

- **ngw-kit:** duplication of the server filter by the client ([5fc0e92](https://github.com/nextgis/nextgisweb_frontend/commit/5fc0e92e625ecebae49a793f15e641a7a68716e7))
- **ngw-kit:** update loaded date before property filter ([b40df4d](https://github.com/nextgis/nextgisweb_frontend/commit/b40df4d8742e970060e3eee60c6549d53567b938))

## [1.2.6](https://github.com/nextgis/nextgisweb_frontend/compare/v1.2.5...v1.2.6) (2021-07-23)

### Bug Fixes

- **leaflet-map-adapter:** resolve geojson adapter layerdefinition problem ([071fd5a](https://github.com/nextgis/nextgisweb_frontend/commit/071fd5ae4f0e6b41d1644ba050cd201e806f7445))

## [1.2.5](https://github.com/nextgis/nextgisweb_frontend/compare/v1.2.4...v1.2.5) (2021-07-22)

### Bug Fixes

- **mapbox-map-adapter:** show label not only for filtered layer ([8caa4c3](https://github.com/nextgis/nextgisweb_frontend/commit/8caa4c399a2a2e8cf38c172c4208c80987da1c1c))

## [1.2.4](https://github.com/nextgis/nextgisweb_frontend/compare/v1.2.3...v1.2.4) (2021-07-22)

### Bug Fixes

- **mapboxgl-map-adapter:** clean popup on vectorlayer remove ([7851b73](https://github.com/nextgis/nextgisweb_frontend/commit/7851b7310b11f269d6632f5b72d8c5eeb99a7959))

### Features

- **leaflet-map-adapter:** label redraw on map position change ([241efc1](https://github.com/nextgis/nextgisweb_frontend/commit/241efc142ef29eef898e5b4adadff3e8208a3091))
- **mapbox-map-adapter:** GeoJson layer label workaround ([b7fa371](https://github.com/nextgis/nextgisweb_frontend/commit/b7fa371e5a22943e726962e92244d9d164da685e))

## [1.2.3](https://github.com/nextgis/nextgisweb_frontend/compare/v1.2.2...v1.2.3) (2021-07-21)

### Bug Fixes

- **cancelable-promise:** handle error for CancelablePromise.all ([0a47b11](https://github.com/nextgis/nextgisweb_frontend/commit/0a47b11f11fbb4b6bac1fcba22fa7a9573b4969f))
- **cesium:** empty default imagery provider ([f17c211](https://github.com/nextgis/nextgisweb_frontend/commit/f17c2113e24a2af46bd6283eb64eb10b5b987ac9))
- **vuetify:** improve BaselayerSelect ([89d8ef5](https://github.com/nextgis/nextgisweb_frontend/commit/89d8ef5c25b6858fae345e4061f471ba52bb2c7d))

### Features

- **mapboxgl-map-adapter:** add popup for selected feature ([ef87167](https://github.com/nextgis/nextgisweb_frontend/commit/ef87167a8df611a0e7b55c04b8090af14c053adc))
- **ngw-kit:** export createPopupContent util ([a7f00dc](https://github.com/nextgis/nextgisweb_frontend/commit/a7f00dcffbf21d5516fc27a3e704c85785fc07c0))

## [1.2.2](https://github.com/nextgis/nextgisweb_frontend/compare/v1.2.1...v1.2.2) (2021-07-16)

### Bug Fixes

- **mapbox-map-adapter:** change osm adapter url ([9af5679](https://github.com/nextgis/nextgisweb_frontend/commit/9af56796fa35ad4ef635d747aaf90cf9a29481a9))
- **ngw-connector:** disable request params list convert to object ([f67aeae](https://github.com/nextgis/nextgisweb_frontend/commit/f67aeae8aa35d8c6adbc1f8229d1e3bdc09f9acc))
- **webmap:** add check for layer exist on properties filter ([dbcd588](https://github.com/nextgis/nextgisweb_frontend/commit/dbcd588cd29d66f8927f1c748f8aeec74a13d9e4))

### Features

- **ngw-kit:** handle Infinity in fetchNgwItems query limit param ([8a634d7](https://github.com/nextgis/nextgisweb_frontend/commit/8a634d7d8fe0e1ef926802f7eec36f8b097170fd))

## [1.2.1](https://github.com/nextgis/nextgisweb_frontend/compare/v1.2.0...v1.2.1) (2021-07-12)

### Bug Fixes

- **ol-map-adapter:** geojson adapter layer remove ([3705f27](https://github.com/nextgis/nextgisweb_frontend/commit/3705f27c5d75aba9f385ceda27aa26ef94cb0533))
- **utils:** fix objectDeepEqual function ([720eabe](https://github.com/nextgis/nextgisweb_frontend/commit/720eabe7645a66fc3addd118c724679af6264652))

### Performance Improvements

- **ol-map-adapter:** style function for each feature ([fed8575](https://github.com/nextgis/nextgisweb_frontend/commit/fed8575d7beb6dd23b22cc2eff2e02b73f0c8f7b))

# [1.2.0](https://github.com/nextgis/nextgisweb_frontend/compare/v1.1.2...v1.2.0) (2021-07-08)

### Bug Fixes

- **ngw-connector:** do not create new instance on same url and auth ([2ddb39f](https://github.com/nextgis/nextgisweb_frontend/commit/2ddb39fd8376420d5b1bbd0d617485cb9ff82f67))

### Features

- handle vector layer mouse over and out events ([2e94152](https://github.com/nextgis/nextgisweb_frontend/commit/2e94152fac64b8e022dab7940614487763ce57af))
- **vue:** update cache on resource store patch ([3f0cac7](https://github.com/nextgis/nextgisweb_frontend/commit/3f0cac7923d59bdbe1589f00dbdc581564deb02f))

# [1.0.0-beta.10](https://github.com/nextgis/nextgisweb_frontend/compare/v1.0.0-beta.9...v1.0.0-beta.10) (2021-05-18)

## [1.1.2](https://github.com/nextgis/nextgis_frontend/compare/v1.1.1...v1.1.2) (2021-06-28)

### Bug Fixes

- **cancelable-promise:** do not cancel already complate promise ([c01c871](https://github.com/nextgis/nextgis_frontend/commit/c01c8716f88ee00658ae1e2041af15fbf4631564))
- **ngw-kit:** protect firstShowAdapter from multiple creation ([55061f8](https://github.com/nextgis/nextgis_frontend/commit/55061f8f1d2cb2102ca05ecf7430f40182c361f6))

### Features

- **cesium:** change default screenSpaceError value ([9a417d6](https://github.com/nextgis/nextgis_frontend/commit/9a417d6c3b64a01f6e6d94abfa08cbdd942b1038))

## [1.1.1](https://github.com/nextgis/nextgis_frontend/compare/v1.1.0...v1.1.1) (2021-06-25)

**Note:** Version bump only for package root

# [1.1.0](https://github.com/nextgis/nextgis_frontend/compare/v1.0.1...v1.1.0) (2021-06-25)

### Features

- **cache:** add array to match options deep compare ([b3e6717](https://github.com/nextgis/nextgis_frontend/commit/b3e67174977f0985678580a2ef1096220a787ff5))
- **cache:** new package to cache key value with async ability ([4b429a9](https://github.com/nextgis/nextgis_frontend/commit/4b429a93f2ef7d5a362ae708375ee87c18e2c464))
- **ngw-connector:** get already created connector by url only ([0eb5e2f](https://github.com/nextgis/nextgis_frontend/commit/0eb5e2f58fd82485ee825cae3bab3f3ff598b8eb))
- **ngw-kit:** features request cache option ([1182bc7](https://github.com/nextgis/nextgis_frontend/commit/1182bc7b9d74f958f49804b7ceeb840869e3f232))

### types

- **ngw-connector:** rename ([0e7f0b9](https://github.com/nextgis/nextgis_frontend/commit/0e7f0b979a774ea27ad45a0f7d7576ff11ad8d56))

### BREAKING CHANGES

- **ngw-connector:** FeatureLayerFields type is now FeatureProperties

## [1.0.1](https://github.com/nextgis/nextgis_frontend/compare/v1.0.0...v1.0.1) (2021-06-08)

### types

- rename interface ([b8e5f7c](https://github.com/nextgis/nextgis_frontend/commit/b8e5f7cd4a2bdb289a34fb7a11b3f560b5dd897c))

### BREAKING CHANGES

- change GetNgwLayerItemsOptions to GetNgwItemsOptions

# [1.0.0](https://github.com/nextgis/nextgis_frontend/compare/v1.0.0-beta.9...v1.0.0) (2021-06-07)

### Bug Fixes

- **ngw-connect:** remove unnecessary console log ([ef6bd02](https://github.com/nextgis/nextgis_frontend/commit/ef6bd026e69132694fbc6b83fdab480712d0377e))
- **ngw-connector:** do not throw error on node data load6 use promise reject ([c33c178](https://github.com/nextgis/nextgis_frontend/commit/c33c178dadcf30cfe12e9f6bf07bbc6e59da4188))
- **ngw-kit:** fix emppty identify geometry ([9bc2342](https://github.com/nextgis/nextgis_frontend/commit/9bc2342aae5441497acf0ade2b9fc993ab6a3f09))
- **ngw-kit:** on first adapter wait while show layer ([32fe7a0](https://github.com/nextgis/nextgis_frontend/commit/32fe7a0afde48fc8a46626fac1b5f8aa0b942775))
- **ngw-uploader:** correct imports and sandbox url ([d27891d](https://github.com/nextgis/nextgis_frontend/commit/d27891db05360167842efbbfcc43ee7a15d3008f))
- **qms:** add createQmsAdapter options ([65cf6ee](https://github.com/nextgis/nextgis_frontend/commit/65cf6eec97cf9d12db118c9a0ccdb8e50bad4e88))

### Features

- **nge-kit:** add uploadFeatureAttachment util ([14fa802](https://github.com/nextgis/nextgis_frontend/commit/14fa802d237976f8b2c75584cfb0659ed31bd2b8)), closes [#CU-m356](https://github.com/nextgis/nextgis_frontend/issues/CU-m356)
- **ngw-kit:** update features request params on no geom ([352fd22](https://github.com/nextgis/nextgis_frontend/commit/352fd220dca87de7018b86206aac31008f5a7e20))
- **url-runtime-params:** remove trailing sharp from hash ([514adec](https://github.com/nextgis/nextgis_frontend/commit/514adec69c697beacb6d2aee88c0dfd50f540006))
- **utils:** add degrees to radian transform function ([9ce078a](https://github.com/nextgis/nextgis_frontend/commit/9ce078a4aef77ed58efad8a7e1736a7d49172a1d))
- **vuetify:** NgwLayersList remove layer ability ([320ce0e](https://github.com/nextgis/nextgis_frontend/commit/320ce0effd76c6562036c6558564cecc06e83231)), closes [#CU-jzby65](https://github.com/nextgis/nextgis_frontend/issues/CU-jzby65)
- **webmap:** webmap container get set functions ([f0a1491](https://github.com/nextgis/nextgis_frontend/commit/f0a1491a471ccfa2538c48c1b307d6d5fa3d713c))

# [1.0.0-beta.9](https://github.com/nextgis/nextgisweb_frontend/compare/v1.0.0-beta.8...v1.0.0-beta.9) (2021-05-03)

### Bug Fixes

- **demo:** show codepen icon ([4ed6968](https://github.com/nextgis/nextgisweb_frontend/commit/4ed6968e7afac56e19c332cd02ebbb40c9043259))

### Features

- **ngw-kit:** add identify item for speedup ngw selection ([b051f9f](https://github.com/nextgis/nextgisweb_frontend/commit/b051f9f6f596f3a54645e5ccbc628907ed83fca1))

# [1.0.0-beta.8](https://github.com/nextgis/nextgisweb_frontend/compare/v1.0.0-beta.7...v1.0.0-beta.8) (2021-05-02)

### Features

- **ngw-kit:** ngw webmap item bookmarks handler ([edd02b9](https://github.com/nextgis/nextgisweb_frontend/commit/edd02b9025e5d5572c9c79f627044c6f0fceab93))

# [1.0.0-beta.7](https://github.com/nextgis/nextgisweb_frontend/compare/v1.0.0-beta.6...v1.0.0-beta.7) (2021-04-23)

### Bug Fixes

- **ngw-connector:** get resource children resourceId zero check ([73d50ec](https://github.com/nextgis/nextgisweb_frontend/commit/73d50ecd07d023ed53699ac7e4b151c6b879e1ab))
- **ngw-connector:** use `this` in fabric method ([f7d5763](https://github.com/nextgis/nextgisweb_frontend/commit/f7d5763379057623f645cbe099f4372c076def61))
- **ngw-kit:** ngw-webmap tree sublevel order ([25dc798](https://github.com/nextgis/nextgisweb_frontend/commit/25dc798f63f4f20b0bb1011c849efec11248c683))

# [1.0.0-beta.6](https://github.com/nextgis/nextgisweb_frontend/compare/v1.0.0-beta.5...v1.0.0-beta.6) (2021-04-04)

### Bug Fixes

- **cesium:** change geojson extrude height set ([96df3c2](https://github.com/nextgis/nextgisweb_frontend/commit/96df3c257c6ef07ca9139bdb456936399f1a539f))
- **demo:** import utils from cdn ([f064e84](https://github.com/nextgis/nextgisweb_frontend/commit/f064e84214cc4347722c34e966fb67fac184db7f))
- **leafelet-map-adapter:** safe make remote options ([70dc9d6](https://github.com/nextgis/nextgisweb_frontend/commit/70dc9d66faf75d9344d2532dba16112081f13861))
- **ngw-connector:** node request write data for no POST mode ([e31533f](https://github.com/nextgis/nextgisweb_frontend/commit/e31533fb888b91e655804abb51951b0a744fe618))
- **ngw-kit:** inject item into the createRasterAdapter class factory ([567809b](https://github.com/nextgis/nextgisweb_frontend/commit/567809b366231f4b78453f52e544e6bc134cd486))
- **ngw-kit:** insert headers into createOnFirstShowAdapter addLayer method ([d230fe2](https://github.com/nextgis/nextgisweb_frontend/commit/d230fe2f484f42ff1e0a99f9ff33d60526b55bdd))
- **vue:** fix vue observable leaks ([612ea1f](https://github.com/nextgis/nextgisweb_frontend/commit/612ea1fc72898e1061d4bb3b2a107e59230afd20))
- **vue:** prop definition ([5ccbd4c](https://github.com/nextgis/nextgisweb_frontend/commit/5ccbd4c605231dabe4bbf233ab597f070f7be413))
- **vue:** set types for VueNgwMap adapter components ([d1e0782](https://github.com/nextgis/nextgisweb_frontend/commit/d1e078208701e0fe81c552e18af88a7f8cab5c06))

### Features

- **area:** add new Area package ([6658344](https://github.com/nextgis/nextgisweb_frontend/commit/665834493f2d25f2163b57bf41f9b25cc3c2e086))
- **eslint:** add prettier rules ([457c0a1](https://github.com/nextgis/nextgisweb_frontend/commit/457c0a1c6362fb99020e536ee48860ed03ca7aa7))
- **ngw-kit:** add datetime ngw formatter ([2d75cca](https://github.com/nextgis/nextgisweb_frontend/commit/2d75cca95106aa6eeeb9ae3bd8348f8e92b72bc8))
- **utils:** add getPolygons coordinates function ([ff5864b](https://github.com/nextgis/nextgisweb_frontend/commit/ff5864b9070712c62bb7060bdcb75a9c7dddff99))
- **utils:** clipbord static create may throw error ([102a843](https://github.com/nextgis/nextgisweb_frontend/commit/102a8432158a3e6c345daaea40e0055bdfd76812))

# [1.0.0-beta.5](https://github.com/nextgis/nextgisweb_frontend/compare/v1.0.0-beta.4...v1.0.0-beta.5) (2021-02-13)

### Bug Fixes

- **cesium:** TileLayer ordering ([41a8f05](https://github.com/nextgis/nextgisweb_frontend/commit/41a8f05dc5050b54886b1bac22fbd31fb6218f14))
- **cesium:** Tilset3D adapter paint ([5f6160a](https://github.com/nextgis/nextgisweb_frontend/commit/5f6160af45867a3a31697c0b1659619a5a09fcee))

### Features

- **cesium:** add tilset3d adapter paint options ([a9caba5](https://github.com/nextgis/nextgisweb_frontend/commit/a9caba56225609202ff350e232ada5af77bbfa6a))
- **ngw-kit:** add feature request srs param ([3deb546](https://github.com/nextgis/nextgisweb_frontend/commit/3deb54649789736aacd2ebf6f3f71f388938debb))
- **ngw-kit:** improve createOnFirstShowAdapter ([7a522d7](https://github.com/nextgis/nextgisweb_frontend/commit/7a522d7ca715ef49c41e219b955b4eba573973dd))
- **utils:** add function to get coordinates from bbox ([d7b2ea7](https://github.com/nextgis/nextgisweb_frontend/commit/d7b2ea7cef1b53e01f4a8aacf929d0b115a01778))
- **webmap:** ratio in vectorlayer adapter interface ([cc3d835](https://github.com/nextgis/nextgisweb_frontend/commit/cc3d835879c5223e73e6db1026db1a419980182f))

### Performance Improvements

- **ngw-commector:** decrease get resource queries count ([598e6e8](https://github.com/nextgis/nextgisweb_frontend/commit/598e6e81c1e57b00d49dc7027ac9d3f017949814))

# [1.0.0-beta.4](https://github.com/nextgis/nextgisweb_frontend/compare/v1.0.0-beta.3...v1.0.0-beta.4) (2021-01-17)

### Bug Fixes

- **leaflet:** remove forgotten console logs ([4954cde](https://github.com/nextgis/nextgisweb_frontend/commit/4954cdebbb5c4859126c9ac5d1599b7d8ec04f78))

### Features

- add setViewDelay options to control map update ([3c50948](https://github.com/nextgis/nextgisweb_frontend/commit/3c50948d8ce31d79879cf566f827cee78fc1af31))
- **tree:** TreeHelper ([4bd96b9](https://github.com/nextgis/nextgisweb_frontend/commit/4bd96b994beab84283dc79398ee9a9b4b98a7790))
- **utils:** geom coordinates count ([0455afa](https://github.com/nextgis/nextgisweb_frontend/commit/0455afa68865ec1759499ece16e93fed00ea541f))
- **webmap:** create webmap from TileJson ([9e84ea1](https://github.com/nextgis/nextgisweb_frontend/commit/9e84ea18653104030884f6fec76e7680436d71bd))
- **webmap:** get zoom from tilejson ([80ded2f](https://github.com/nextgis/nextgisweb_frontend/commit/80ded2f2a908b54c046dd4e4f01046edd88e398c))

### Performance Improvements

- **leaflet:** abort image overlay request on view change ([d8613f0](https://github.com/nextgis/nextgisweb_frontend/commit/d8613f0be10e730d1ec9bb4ee0f2fa27c1687009))
- **leaflet:** abort xhr tile loading on setView ([f7e9ed0](https://github.com/nextgis/nextgisweb_frontend/commit/f7e9ed044ed39fbc95c73ad381560e692dda6046))
- **leaflet:** setViewDelay for tile layer ([229ef92](https://github.com/nextgis/nextgisweb_frontend/commit/229ef9211a9aac27b5d7ca86f04118e291579d8b))

# [1.0.0-beta.3](https://github.com/nextgis/nextgisweb_frontend/compare/v1.0.0-beta.2...v1.0.0-beta.3) (2020-12-19)

### Bug Fixes

- **cesium-map-adapter:** extent from bounding sphere ([336bbe9](https://github.com/nextgis/nextgisweb_frontend/commit/336bbe901ca8d982b32eadbdcf2d603886667815))
- **ngw-kit:** show only one enabled webmap basemap ([18a6022](https://github.com/nextgis/nextgisweb_frontend/commit/18a6022f5b58b45ee6b5bd92c6053fe3d3842866))
- **utils:** function name typos ([06d7a75](https://github.com/nextgis/nextgisweb_frontend/commit/06d7a753a26211ca4ac374d166cf457437fdccb6))
- **vue:** NgwlayersList independent mode ([57e1c35](https://github.com/nextgis/nextgisweb_frontend/commit/57e1c35b4d57f9edff31318df8036777ed8f8657))
- **vuetify:** NgwLayersList init select ([46ec3cb](https://github.com/nextgis/nextgisweb_frontend/commit/46ec3cbcd9159c27b30ceda3523a9a9c53432c98))
- provide support for map preclick event ([9400b31](https://github.com/nextgis/nextgisweb_frontend/commit/9400b31c116d15f6ae9e68b7b2c0369fa1f906b9)), closes [#8](https://github.com/nextgis/nextgisweb_frontend/issues/8)
- **webmap:** set zero zoom ([059e6ea](https://github.com/nextgis/nextgisweb_frontend/commit/059e6ea243a0ba0b6cce58905dde58485bc5d372))

### Features

- **cancelable-promise:** add timeout ([3c207b5](https://github.com/nextgis/nextgisweb_frontend/commit/3c207b54d2910a67ae71c2fa09542d1b06b97ed9))
- **cesium-map-adapter:** add watchTerrainChange geojson option ([15f1d8e](https://github.com/nextgis/nextgisweb_frontend/commit/15f1d8ef5ba427b5dc27f6c9d9b470887947ab4d))
- add new library `progress` ([5a75e8c](https://github.com/nextgis/nextgisweb_frontend/commit/5a75e8c219e0c8c0aef2f9e4f0536709b93cd59c))

# [1.0.0-beta.2](https://github.com/nextgis/nextgisweb_frontend/compare/v1.0.0-beta.1...v1.0.0-beta.2) (2020-11-28)

### Bug Fixes

- **ngw-connector:** fixes to apiRequest cancel work ([0ac44ee](https://github.com/nextgis/nextgisweb_frontend/commit/0ac44eee447019593ae80529cc3b063171f8f88c)), closes [#6](https://github.com/nextgis/nextgisweb_frontend/issues/6)
- **ngw-kit:** clean layer adapter options ([642b1e8](https://github.com/nextgis/nextgisweb_frontend/commit/642b1e810a337231a989b323f24d0c5502efd9ee))
- **ngw-kit:** ngw webmap item childrensafe reverse ([fbcb433](https://github.com/nextgis/nextgisweb_frontend/commit/fbcb4330b193cb914fa184ccdb6ac81bc2b8a5f6))
- **ngw-kit:** not identify for not supported layer ([1fbd7dc](https://github.com/nextgis/nextgisweb_frontend/commit/1fbd7dc28c7d6bc6fa4b1ac20e894fbbd3b27a2c))
- **ngw-map:** identify order ([1635f61](https://github.com/nextgis/nextgisweb_frontend/commit/1635f61e0c38fd913a850807cd1d084320016d3a))
- **utils:** applyMixin options on no replace ([4362c4c](https://github.com/nextgis/nextgisweb_frontend/commit/4362c4cb36dcd885803bb9dde36512ced21287cb))

### Features

- **cesium-map-adapter:** add geojson adapter getExtent method ([84f0fb9](https://github.com/nextgis/nextgisweb_frontend/commit/84f0fb991c1f013d0f08e28c4e168d85cb1d31a4))
- **cesium-map-adapter:** add map click event ([90ac3ab](https://github.com/nextgis/nextgisweb_frontend/commit/90ac3ab3464341984da524306b19f0e966e1ef72))
- **cesium-map-adapter:** add subdomains for TileAdapter ([36e6b93](https://github.com/nextgis/nextgisweb_frontend/commit/36e6b932c7f1b62ece5ca2d1ff1109e3e65be97f))
- **ngw-kit:** add toGeojson in ngw layer item response ([a9f073a](https://github.com/nextgis/nextgisweb_frontend/commit/a9f073a50dac3ecf3472e7b90f4124b8e3a6b772))
- **ngw-kit:** log to get item extensions if not request param set ([b2bf132](https://github.com/nextgis/nextgisweb_frontend/commit/b2bf13205d4b2a04ca58f63b03523007dcaff199))
- **ngw-kit:** update feature request params ([4b2ffe8](https://github.com/nextgis/nextgisweb_frontend/commit/4b2ffe8170216e168bdd8f977a0d72d87277c181))
- **ngw-map:** add promise groups handler ([864fc6d](https://github.com/nextgis/nextgisweb_frontend/commit/864fc6d3a905e72136df3795f1e86046d54e0fd4))
- **qms-kit:** add subdomains support from origin_url ([8b6eb1a](https://github.com/nextgis/nextgisweb_frontend/commit/8b6eb1a7d60c27f3592b26642a4cfcd25086dcb5))
- **utils:** add debug log util ([6435c77](https://github.com/nextgis/nextgisweb_frontend/commit/6435c779050faa8b0e36945c69bbd22a55dba5ca))
- **utils:** deprecated helper utils ([9bab695](https://github.com/nextgis/nextgisweb_frontend/commit/9bab695eb840d49015c739c8f871305e57640aab))

### Performance Improvements

- **ngw-map:** identify only when listeners exist ([f591343](https://github.com/nextgis/nextgisweb_frontend/commit/f5913431b110b001e1403ee59fc97c343ea576c6))

### BREAKING CHANGES

- **ngw-kit:** `extensions` for any ngw feature request is now empty for default
- **utils:** removed latLng from MapClickEvent, use lngLat: numner[] instead

# [1.0.0-beta.1](https://github.com/nextgis/nextgisweb_frontend/compare/v1.0.0-beta.0...v1.0.0-beta.1) (2020-11-16)

**Note:** Version bump only for package root

# [1.0.0-alpha.11](https://github.com/nextgis/nextgisweb_frontend/compare/v1.0.0-alpha.10...v1.0.0-alpha.11) (2020-11-02)

### Bug Fixes

- **cesium:** disable zoom undergroung ([fac7bdf](https://github.com/nextgis/nextgisweb_frontend/commit/fac7bdf43fd570aba5f97ec13c77225e32e32a0b))
- **cesium:** do not clamp to ground 3d geojson ([78e1be3](https://github.com/nextgis/nextgisweb_frontend/commit/78e1be384b3a708d2c89136d3f63890315b738b8))
- **ngw-map:** constructor options for control ([7d40e0c](https://github.com/nextgis/nextgisweb_frontend/commit/7d40e0c6d52f3d734cd5f28173f03e4a1a0943df))
- **vue:** NgwLayersList selection event ([054b42a](https://github.com/nextgis/nextgisweb_frontend/commit/054b42a90559196ab4302a6607d8fad8e4d0910c))
- **vue:** NgwlayersList visibility toggle ([e5a9d5c](https://github.com/nextgis/nextgisweb_frontend/commit/e5a9d5c9d9333e155364e99a1164c805ddd29f94))
- **webmap:** constructor options; move controls options from ngw to webmap ([611b8c0](https://github.com/nextgis/nextgisweb_frontend/commit/611b8c0af120c726ccf42eca0a608edbd54bb1c1))

### Features

- **ngw-kit:** add feature request extensions param ([0a3f839](https://github.com/nextgis/nextgisweb_frontend/commit/0a3f839925b23012a406bfe088cb318c0f1b2cf0))
- **ngw-kit:** add parse date from ngw feature and store util ([6cc45de](https://github.com/nextgis/nextgisweb_frontend/commit/6cc45ded20b3e14f464c63ed02db1a385689f540))
- **utils:** add geojson eachCoordinates util ([f50e556](https://github.com/nextgis/nextgisweb_frontend/commit/f50e5568cff8af3426842201a1e9310d825424eb))
- **vue:** selection for NgwLayersList ([7029a73](https://github.com/nextgis/nextgisweb_frontend/commit/7029a73555d73b1937f44d82ce0d5942fa933c49))
- **vue:** use vuetify tree prop to NgwLayersList selection strategy ([2c5f5e6](https://github.com/nextgis/nextgisweb_frontend/commit/2c5f5e663a07b2945c7884ffb6902d0463ee225e))

# [1.0.0-alpha.10](https://github.com/nextgis/nextgisweb_frontend/compare/v1.0.0-alpha.9...v1.0.0-alpha.10) (2020-10-20)

### Bug Fixes

- **ngw-kit:** remove async from NgwWebmapItem child add ([024cd13](https://github.com/nextgis/nextgisweb_frontend/commit/024cd13781f8c089af081511d8a784c4b0089405))
- **ngw-kit:** set NgwWebmap tree item property before layer load ([edb38ab](https://github.com/nextgis/nextgisweb_frontend/commit/edb38abb8a45d7ee1933a1fee633c753a52e11eb))
- **ngw-kit:** webmap item children ordering ([952f72f](https://github.com/nextgis/nextgisweb_frontend/commit/952f72fca18b6222e53d8ac3a5ad615ae40a2aa1))
- **ngw-map:** constructor options ([d78dd12](https://github.com/nextgis/nextgisweb_frontend/commit/d78dd1268c916479359a70299aa42dcfaac0e738))

### Code Refactoring

- **webmap:** change default paint ([1baea95](https://github.com/nextgis/nextgisweb_frontend/commit/1baea95158e2cd8b79ec2de6b95a377030951d0f))

### Features

- **casium:** zoomIn and zoomOut onground control ([00818d0](https://github.com/nextgis/nextgisweb_frontend/commit/00818d08489456dc0c5104191e70cf9c21c945f3))
- **vue:** NgwlayersList bubble with propagation ([2c023bd](https://github.com/nextgis/nextgisweb_frontend/commit/2c023bd29b54c47d67e1eb0afe5589772e6e3359))
- **vue:** NgwLayersList ctrl key to propagation reverse ([2ecf4a5](https://github.com/nextgis/nextgisweb_frontend/commit/2ecf4a553cd8788018b664c7e5bf3e8e4fc62b12))

### BREAKING CHANGES

- **webmap:** changed the default paint: the fill is semi-transparent, add stroke

# [1.0.0-alpha.9](https://github.com/nextgis/nextgisweb_frontend/compare/v1.0.0-alpha.8...v1.0.0-alpha.9) (2020-10-15)

### Bug Fixes

- **cesium-map-adapter:** set layer adapters request headers ([eb2b570](https://github.com/nextgis/nextgisweb_frontend/commit/eb2b5702062b44b7885d3582fe953986fd4b02d9))
- **leaflet-map-adapter:** maxBounds hotfix ([18452bc](https://github.com/nextgis/nextgisweb_frontend/commit/18452bc519c15ac2e47927e6145503f5e516d3f4))
- **ngw-connector:** retunr undefined on empty apiRequest ([32bca5d](https://github.com/nextgis/nextgisweb_frontend/commit/32bca5df691840740095b62465ff58c1a05c2586))
- **ngw-kit:** not stringify null on save ngw feature ([9174017](https://github.com/nextgis/nextgisweb_frontend/commit/91740174be9086af26568e48deff3b9d3c353fe3))
- **utils:** update applyMixins util to allow babel build ([a46cb82](https://github.com/nextgis/nextgisweb_frontend/commit/a46cb82d09b955aa43ab901750aa0ed5975b9fdd))
- **webmap:** webmap constructor options ([8c92b6c](https://github.com/nextgis/nextgisweb_frontend/commit/8c92b6c17e4b0f69630abb5ad0ffa78234d50a6f))

### Code Refactoring

- change WebMap and NgwMap constructor options ([de7eaf9](https://github.com/nextgis/nextgisweb_frontend/commit/de7eaf900ece63cf91596b726ad19918f3b926b7))

### Features

- add getExtent method for all mapAdapters GeoJsonLayerAdapter ([9254c3b](https://github.com/nextgis/nextgisweb_frontend/commit/9254c3bf4b1200c69126d770525a8b6b20a9f5c2))
- **geocoder:** index for all result items ([a1c705c](https://github.com/nextgis/nextgisweb_frontend/commit/a1c705ce27681df4a7765ff746f69a3c000e70fd))
- **item:** add @nextgis/tree dependency ([a0d6cc5](https://github.com/nextgis/nextgisweb_frontend/commit/a0d6cc56d7a972d1891242feeff4e746d7e45e94))
- **ngw-connector:** add static create method ([00b58d7](https://github.com/nextgis/nextgisweb_frontend/commit/00b58d7e8be7d898142f44cd53414c45dbc4408e))
- **ngw-kit:** calculate group NgwWebMapItem init visibility ([3ec0d57](https://github.com/nextgis/nextgisweb_frontend/commit/3ec0d5719a21f4e963b8132268ed4d529edc4556))
- **ngw-map:** default bounds; add mapOption for show osm baselayer ([8df4e0e](https://github.com/nextgis/nextgisweb_frontend/commit/8df4e0ea53a41f3df7a782c973686c160c3552d6))
- **ngw-orm:** validate resource ([c8ec5f2](https://github.com/nextgis/nextgisweb_frontend/commit/c8ec5f21be1100f55d728ddfcc825a059de99520))
- **ol-map-adapter:** use add layer opacity option ([0e8aa48](https://github.com/nextgis/nextgisweb_frontend/commit/0e8aa48dd0a154c37e187cea54951f4d596ef88d))
- **utils:** add flatten and unflatten functions ([6562c34](https://github.com/nextgis/nextgisweb_frontend/commit/6562c34162b7d49e91fe1a6661457a620b737aa7))
- **vue:** add GeojsonLayer paint param ([5b19276](https://github.com/nextgis/nextgisweb_frontend/commit/5b19276c688affa99afabc3d185307e1c95af34d))
- **vue:** NgwLayersList propagation param ([636c46b](https://github.com/nextgis/nextgisweb_frontend/commit/636c46bf387be491819297e42346beea246de8f1))
- **vue:** VueNgwMap bounds param watch ([ed6cd1e](https://github.com/nextgis/nextgisweb_frontend/commit/ed6cd1e1a5919a61d7074e890e66114cbf6b77ba))

### Performance Improvements

- **vue:** Vuetify NgwLayersList set visibility only for changed ([bfddc9e](https://github.com/nextgis/nextgisweb_frontend/commit/bfddc9e062c155d3e9ea62f6df18bacbc34acadd))

### BREAKING CHANGES

- `new WebMap({ mapAdapter: new MapAdapter(), ...appOptions, mapOptions: MapOptions })` > `new WebMap(mapOptions)`
- `new NgwMap(new MapAdapter(), ngwMapOptions)` > `new NgwMap(ngwMapOptions)`
- `WebMapOptions.create` is now `true` by default

# [1.0.0-alpha.8](https://github.com/nextgis/nextgisweb_frontend/compare/v1.0.0-alpha.7...v1.0.0-alpha.8) (2020-10-06)

### Features

- **geocoder:** add new geocoder package ([e8aa41b](https://github.com/nextgis/nextgisweb_frontend/commit/e8aa41b35a0ebd1d9a77088d219a93ed061425d8))
- **utils:** add number utils ([d2378ba](https://github.com/nextgis/nextgisweb_frontend/commit/d2378ba53a3d7b371087aba98a99f5b90e007d92))

# [1.0.0-alpha.7](https://github.com/nextgis/nextgisweb_frontend/compare/v1.0.0-alpha.6...v1.0.0-alpha.7) (2020-09-22)

### Bug Fixes

- **cesium:** TileAdapter baselayer ordering ([c7805c9](https://github.com/nextgis/nextgisweb_frontend/commit/c7805c9fc44303bc936b7af96a101aecc126ed91))
- **ngw-connector:** remove requestControl ([a5a0484](https://github.com/nextgis/nextgisweb_frontend/commit/a5a0484eb23393dd44da6b55e22f0b7f6525b6bd))

### Code Refactoring

- **utils:** update geom utils ([b7e1f7a](https://github.com/nextgis/nextgisweb_frontend/commit/b7e1f7aab478603f35c49470cfff71d09f58d922))

### Features

- **cancelable-promise:** add control GetOrCreateDecorator ([77eec38](https://github.com/nextgis/nextgisweb_frontend/commit/77eec38578db300ec5b809daf348b69a2b05078e))
- **ngw-connector:** add getResourceIdOrError method ([80769c7](https://github.com/nextgis/nextgisweb_frontend/commit/80769c7d2e0a915222a20e3e08476c514f6a0826))
- **util:** add keyInObj typescript helper ([fabb5e0](https://github.com/nextgis/nextgisweb_frontend/commit/fabb5e017d6b3b228d6cdb98a3fffe0ce8e57929))
- **vues:** add onBeforeDelete hook ([be5b966](https://github.com/nextgis/nextgisweb_frontend/commit/be5b966065cdcab13f3883c0c0a65ae28045f906))

### BREAKING CHANGES

- **utils:** WebMap static property utils have been removed, import utilites from `@nextgis/webmap` library instead

# [1.0.0-alpha.6](https://gitlab.com/nextgis_private/aeronetservice/compare/v1.0.0-alpha.5...v1.0.0-alpha.6) (2020-09-09)

### Bug Fixes

- **vue:** layer and control components ([6cceee9](https://gitlab.com/nextgis_private/aeronetservice/commit/6cceee96465ce962e97ee439efce6f4ebd07e821))

### Features

- **cancelable-promise:** improve PromisesControl ([ca5fabb](https://gitlab.com/nextgis_private/aeronetservice/commit/ca5fabb60e998f19713704011db58588487aebe7))
- **cancelable-promise:** create abort control ([9768157](https://gitlab.com/nextgis_private/aeronetservice/commit/976815713d25b1da20a96b678668648caf2c0489))
- **utils:** add `arrayCompareStrict` function ([9d65949](https://gitlab.com/nextgis_private/aeronetservice/commit/9d659496fbcf4dd0e2f467d3e18ad7253fcb7041))
- **utils:** add `full` method ([00eb185](https://gitlab.com/nextgis_private/aeronetservice/commit/00eb185fe1859a8bb30b2e9f8d8d10c08c88eb7f))
- **vue:** add GeojsonLayer ([eb5fded](https://gitlab.com/nextgis_private/aeronetservice/commit/eb5fded1b60e3616c51c46e723df0395dcb92d5e))
- **vue:** add VueNgwLayer component ([004b62d](https://gitlab.com/nextgis_private/aeronetservice/commit/004b62dde59f8bdadde0367544eb8f6fddf78514))
- **vue:** GeojsonLayer selected model and onClick ([b3b2ce0](https://gitlab.com/nextgis_private/aeronetservice/commit/b3b2ce0d7023bd738a2496f01d8cd9642dff2a0a))
- **vue:** vuex ResourceStore override delete function ability ([0814ccd](https://gitlab.com/nextgis_private/aeronetservice/commit/0814ccdd86d96c7bc306569fea08c2439b25e65c))
- **webmap:** remove control from promise ([fbeae95](https://gitlab.com/nextgis_private/aeronetservice/commit/fbeae956a3dc7ad01fd90ac3807f484d3ab79424))

# [1.0.0-alpha.5](https://github.com/nextgis/nextgis_frontend/compare/v1.0.0-alpha.4...v1.0.0-alpha.5) (2020-08-25)

### Bug Fixes

- **cesium:** add check for telset3d adapter addLayer ([8fbb0f3](https://github.com/nextgis/nextgis_frontend/commit/8fbb0f3741277da85aba68b8f46ab3d64c71a976))
- **ngw-kit:** webmap iten async addLayer method ([ca90340](https://github.com/nextgis/nextgis_frontend/commit/ca90340b927704d5c0101041fe1caa54d62ce164))

### Features

- **ngw-orm:** update VectorLayer.toTypescript ([81619b2](https://github.com/nextgis/nextgis_frontend/commit/81619b29d60cb7ad7da7a404e2ca48b7624a0635))

# [1.0.0-alpha.4](https://github.com/nextgis/nextgisweb_frontend/compare/v1.0.0-alpha.3...v1.0.0-alpha.4) (2020-08-14)

### Bug Fixes

- **leaflet-map-adapter:** init center option ([f0cff9e](https://github.com/nextgis/nextgisweb_frontend/commit/f0cff9ee40e26043b25c85bf556b78a2a0b5366f))

### Features

- **util:** add coord format transformer ([9709333](https://github.com/nextgis/nextgisweb_frontend/commit/97093339c11b104106dc1f9aff3a3b691b02966c))
- **utils:** add DebounceDecorator ([196284c](https://github.com/nextgis/nextgisweb_frontend/commit/196284cc25033d12a3108aa87706c92c3b4317d4))
- **utils:** move some utils from ngw-kit and webmap to geom ([fbd3d91](https://github.com/nextgis/nextgisweb_frontend/commit/fbd3d913485c537e92068b5284691bb47f123b43))

# [1.0.0-alpha.3](https://github.com/nextgis/nextgisweb_frontend/compare/v1.0.0-alpha.2...v1.0.0-alpha.3) (2020-08-08)

### Bug Fixes

- remove require imports ([be789b8](https://github.com/nextgis/nextgisweb_frontend/commit/be789b89f39741efe146da97eeb19460a7cca527))
- **leaflet-map-adapter:** fix BaseAdapter pane zIndex set ([f73bb6a](https://github.com/nextgis/nextgisweb_frontend/commit/f73bb6ae9b9e3e99c5a1ca7cc859570ce0ce8911))

### Features

- **webmap:** new method getCoordFromMapClick ([439d8c9](https://github.com/nextgis/nextgisweb_frontend/commit/439d8c90fe11193faafc90c9bd33fec2b335bf78))

# [1.0.0-alpha.2](https://github.com/nextgis/nextgisweb_frontend/compare/v1.0.0-alpha.1...v1.0.0-alpha.2) (2020-07-30)

### Bug Fixes

- **ngw-connector:** update error response status code list ([c4d4285](https://github.com/nextgis/nextgisweb_frontend/commit/c4d4285f23490f9dcc3edac8c82b533f6c07ac01))
- improve node/browser splitting ([913a8a1](https://github.com/nextgis/nextgisweb_frontend/commit/913a8a1794890a2e46c4ec72706edf940102943c))

### Code Refactoring

- **ngw-kit:** naming ([f870925](https://github.com/nextgis/nextgisweb_frontend/commit/f8709259501b811f269a89445975969e00db2763))

### Features

- **ngw-kit:** default WebmapLayerAdapter basemap ([4756ef8](https://github.com/nextgis/nextgisweb_frontend/commit/4756ef82084f30eda51fe98e1483e815a7775132))

### BREAKING CHANGES

- **ngw-kit:** replace `import { WebMapLayerAdapter } from @nextgis/ngw-kit` to `import { NgwWebmapLayerAdapter } from @nextgis/ngw-kit` and `import { WebMapLayerItem} from @nextgis/ngw-kit` to `import { NgwWebmapLayerItem } from @nextgis/ngw-kit`

# [1.0.0-alpha.1](https://github.com/nextgis/nextgisweb_frontend/compare/v1.0.0-alpha.0...v1.0.0-alpha.1) (2020-07-28)

### Bug Fixes

- **build:** fix item index.js error ([7a9d27f](https://github.com/nextgis/nextgisweb_frontend/commit/7a9d27f12ebd1f9e7fd974c32905faa36b858d5e))
- **ngw-connector:** improve node/browser separation ([7dd5d8d](https://github.com/nextgis/nextgisweb_frontend/commit/7dd5d8de655cd54ce03ebd77792bf46566265e9c))
- **ngw-kit:** remove unresolved variable ([e74c4c7](https://github.com/nextgis/nextgisweb_frontend/commit/e74c4c7e6ed9c39d4e9837d1830002f3d659d254))
- **ngw-kit:** wms adapter layers options from adapterOptions ([4476a55](https://github.com/nextgis/nextgisweb_frontend/commit/4476a55953a60c3bbc6b58178f90eac998897482))

# [1.0.0-alpha.0](https://github.com/nextgis/nextgisweb_frontend/compare/v0.32.0...v1.0.0-alpha.0) (2020-07-24)

### Bug Fixes

- replace emitter.of by emitter.removeListener ([5a92e2b](https://github.com/nextgis/nextgisweb_frontend/commit/5a92e2b91e741346be39be87d5b9f50b9621c092))
- **cesium:** fix Tilset3D setHeight ([fb95256](https://github.com/nextgis/nextgisweb_frontend/commit/fb952565adb2734ec4a40df2c955ad51cec90c54))
- **control-container:** style url ([326f837](https://github.com/nextgis/nextgisweb_frontend/commit/326f83755e1adfe2e5ff673f50087b54297f0197))
- **mapbox:** right selected event order call ([22c4511](https://github.com/nextgis/nextgisweb_frontend/commit/22c45118ae57c9a2952725a09e26cb423965be03))
- **ngw-kit:** editing for a new layer visibility standard ([d2db4ed](https://github.com/nextgis/nextgisweb_frontend/commit/d2db4ed94648d0854321b4c3192b6cf2ab866652))
- **ngw-kit:** fix addNgwLayer resource options ([c689db1](https://github.com/nextgis/nextgisweb_frontend/commit/c689db13cb8fb2d043ef395ae56ab501cf77a350))
- **properties-filter:** add field type check for like\ilike filter ([55f5c23](https://github.com/nextgis/nextgisweb_frontend/commit/55f5c23c252f6ee1f8cd34207bdaeb43610e68fb))
- **vuetify:** pass $attrs from parent ([778f909](https://github.com/nextgis/nextgisweb_frontend/commit/778f9093dba1b15115806996b7c0984d5bfc84b0))
- **vuetify:** update items on init ([03f78ed](https://github.com/nextgis/nextgisweb_frontend/commit/03f78ed98e74fc2eb005085f1fce30b3a957ece5))
- **webmap:** editing for new layer visibility standard ([32413d0](https://github.com/nextgis/nextgisweb_frontend/commit/32413d085d30073056b8da97c8735ca13016c616))

### Build System

- qms-kit to rollup ([3831a57](https://github.com/nextgis/nextgisweb_frontend/commit/3831a57e661a85386ef14b69cc6ef682cf961394))
- wepmap to rollup ([bc66507](https://github.com/nextgis/nextgisweb_frontend/commit/bc665072f7eefacae748c2cf81f6bdef75d9f8aa))

### Code Refactoring

- rename layerAdapter baseLayer option to baselayer ([368d657](https://github.com/nextgis/nextgisweb_frontend/commit/368d6576278505ddddde2a1ab160a0849e087c70))

### Features

- **cesium:** add maximumScreenSpaceError option for tilset3d adapter ([c82c524](https://github.com/nextgis/nextgisweb_frontend/commit/c82c52452765b2e764f6c3d42bc3522bd36a4258))
- **cesium:** set custom logo ([bd05fd3](https://github.com/nextgis/nextgisweb_frontend/commit/bd05fd3f6e34e9cd7e38bbfe5bd1941583ef8fe8))
- **ngw-connector:** add check for 403 ngw error ([e344663](https://github.com/nextgis/nextgisweb_frontend/commit/e344663a974867e510b460fb00eea1775d801ee4))
- **ngw-connector:** handle network error ([7e4a687](https://github.com/nextgis/nextgisweb_frontend/commit/7e4a687934e9fd8a557a41102e70c8761f7d5d2d))
- **ngw-connector:** new getResourceBy method ([462f0db](https://github.com/nextgis/nextgisweb_frontend/commit/462f0dbed5c0b448f5be60a73e8d70e792a4f87a))
- **ngw-kit:** add webmap item method to cotrol item children order ([4c4e95a](https://github.com/nextgis/nextgisweb_frontend/commit/4c4e95a146c4aeb3d5b5e7a1868ab17e5ff68c1c))
- **ngw-kit:** ngw error handling ([490d068](https://github.com/nextgis/nextgisweb_frontend/commit/490d068021b21fb7ddcd7475d2a669a969f81480))
- **ngw-orm:** remove 3rd part libs to convers geom to wkt, use new ngw api ([01c8e21](https://github.com/nextgis/nextgisweb_frontend/commit/01c8e21321b041024584cdcb8c41998adddb3246))
- **utils:** add new tools ([25e6339](https://github.com/nextgis/nextgisweb_frontend/commit/25e6339b5d079f231f3d1fd3ac91e9d32402e0d5))
- **webmap:** add special MapAdapterOptions option to MapOptions ([e3dd2ec](https://github.com/nextgis/nextgisweb_frontend/commit/e3dd2eceb5b63bf7c19791deacd72b2e047a74f8))
- **webmap:** change default behaviour of addLayer visibility option, its now true ([0e91555](https://github.com/nextgis/nextgisweb_frontend/commit/0e91555cea9666dd3ce8c2df7364f0e588dc8c24))
- **webmap:** implement WebmapLayers get Attributions onlyBaselayer option ([430d51e](https://github.com/nextgis/nextgisweb_frontend/commit/430d51e7211c050ebeffd68b0c839d9a38170054))
- **webmap:** new static method WebMap.get(id) to get webmap instance ([658f537](https://github.com/nextgis/nextgisweb_frontend/commit/658f5372bde27b4d8502856649b2b11e9e4bade7))

### Performance Improvements

- **vuetify:** replace components gwMap param with webMapId ([59a42d3](https://github.com/nextgis/nextgisweb_frontend/commit/59a42d35029c4d713469a1ea2f339c3bb5f3747a))

### BREAKING CHANGES

- No more default export from `qms-kit`. You should replace `import QmsKit from "@nextgis/qms-kit"` to `import { QmsKit } from "@nextgis/qms-kit"` everywhere
- No more default export from `ngw-map`. You should replace `import NgwMap from "@nextgis/ngw-map"` to `import { NgwMap } from "@nextgis/ngw-map"` everywhere
- **webmap:** the added layer `visibility` is now `true`
- LayerAdapter option baseLayer was renamed to baselayer;
- webMap.getBaseLayers() method now return LayerAdapter, not string array of ids

# [0.32.0](https://github.com/nextgis/nextgis_frontend/compare/v0.31.0...v0.32.0) (2020-06-03)

### Bug Fixes

- **cesium:** fitBounds for not Scene3D modes ([8fa4155](https://github.com/nextgis/nextgis_frontend/commit/8fa41559f506a7a41372e0f0e497e215fc0f85f5))
- **cesium:** geojson terrain sample ([308d3d3](https://github.com/nextgis/nextgis_frontend/commit/308d3d352110f9496dded2464c78c663bab7a03b))
- **cesium:** Tileset3DAdapter set terrain height ([790760f](https://github.com/nextgis/nextgis_frontend/commit/790760f0b8b90b9c9d572640612cfc00dabfd5d5))
- **examples:** check paint opacity is number ([1105262](https://github.com/nextgis/nextgis_frontend/commit/1105262687d8b7e85873fe58933ced82d9cb77af))
- **examples:** set type for ngw_resource highlight layer ([13ddcdd](https://github.com/nextgis/nextgis_frontend/commit/13ddcdd3ad346cad9ae99a6f924bcd62299336c5))
- **mapbox:** geojson getSelected method ([e0d859c](https://github.com/nextgis/nextgis_frontend/commit/e0d859cd186876f0b382e1338d1793151d18dd6a))
- **ngw-kit:** check company_logo in settings ([decf777](https://github.com/nextgis/nextgis_frontend/commit/decf777de5f30f27b15265808fa85c8529021cc1))
- **ngw-kit:** set correct options when add WebmapLayerItem ([0c5cd08](https://github.com/nextgis/nextgis_frontend/commit/0c5cd08b62b46fabe88bc51c91f0616d1d8c4a25))
- **ngw-kit:** WebmapLayerItem ordering ([d4a0403](https://github.com/nextgis/nextgis_frontend/commit/d4a04038bc76257595d2eea618629a969ca9ca00))
- **vuetify:** correction for set empty BasemapSelect text ([8ab35e4](https://github.com/nextgis/nextgis_frontend/commit/8ab35e426f9333391c746849c0d2316e2cb62ec3))
- **vuetify:** NgwLayersList root item hide ([abba8cb](https://github.com/nextgis/nextgis_frontend/commit/abba8cbd8a46697ba37a768bd2576086591c344c))

### Features

- **cesium:** implement getCenter ([ea83d8e](https://github.com/nextgis/nextgis_frontend/commit/ea83d8ebd8972123ba0991388e4e53fce91b077e))
- **cesium:** skipLevelOfDetail by default ([7429870](https://github.com/nextgis/nextgis_frontend/commit/7429870fb31231fc26298240d665c4ac840f618a))
- **cesium:** tilset 3d adapter height options ([02973bf](https://github.com/nextgis/nextgis_frontend/commit/02973bfcacb6bde3b7d4e23fdd190d0e81536f57))
- **cesium:** update layer and map adapter ([c9d6a1d](https://github.com/nextgis/nextgis_frontend/commit/c9d6a1db8874586adb5ae1901153e71313aa776b))
- **ngw-kit:** add ngw basemap suppor for url ([958303e](https://github.com/nextgis/nextgis_frontend/commit/958303eed8753d18a8c8d60b72a338c1656388f6))
- **ngw-kit:** add NgwKit.utils.getCompanyLogo method ([3c6fa09](https://github.com/nextgis/nextgis_frontend/commit/3c6fa09321c0e979543b50b93c32da8725920d28))
- **ngw-kit:** add `tmsclient_layer` adapter class support ([87b5976](https://github.com/nextgis/nextgis_frontend/commit/87b59760a574ffc66b1aec1d2df3af301efe1326))
- **qms-kit:** use `y_origin_top` option ([fa02dfd](https://github.com/nextgis/nextgis_frontend/commit/fa02dfd2af3927478fd9f50de7d8173b2dc4f05b))
- **webmap:** vector layer select event ([edd18ba](https://github.com/nextgis/nextgis_frontend/commit/edd18baa3d2b0e5886812e09795de4f041be23ab))
- **webmap:** zoomIn and zoomOut MapAdapter optional methods ([70b807f](https://github.com/nextgis/nextgis_frontend/commit/70b807fd1d157b5505a3d815f24a02fbb1fff6a6))

### Performance Improvements

- **webmap:** addControl conner queue ([5c21367](https://github.com/nextgis/nextgis_frontend/commit/5c21367fc1a0142d56e443948d7d01f49549d5b1))

### BREAKING CHANGES

- Vector layer adapter types were renamed: `circle` > `point`; `fill` > `polygon`.

      The `type` parameter still optional, but it is better to specify explicitly.

  Especially when the layer is initiated empty.

```javascript
// before
webMap.addLayer('GEOJSON', { data: geojson, type: 'fill' });
// after
webMap.addLayer('GEOJSON', { data: geojson, type: 'polygon' });
```

- Updated libraries for linting. Added new rule for worning when no set return type in TypeScript functions.

# [0.31.0](https://github.com/nextgis/nextgis_frontend/compare/v0.30.2...v0.31.0) (2020-05-13)

### Bug Fixes

- **cesium:** GeoJsonAdapter pin color from empty string ([13ef825](https://github.com/nextgis/nextgis_frontend/commit/13ef8258afad19709cf00a055bb772f425542d1a))
- **cesium:** scene requestRender on layers visibility change ([e513a57](https://github.com/nextgis/nextgis_frontend/commit/e513a573af14660750337e951da84387fab433c2))
- **mapbox:** beforeRemove check for map exist ([e6c59cc](https://github.com/nextgis/nextgis_frontend/commit/e6c59cc2b51110c679dfa7dd6e9348926ec473f7))
- **ngw-kit:** create async adapter from parent resource ([808572b](https://github.com/nextgis/nextgis_frontend/commit/808572b5aff6b04783cd7e9edd078e2ea5404dd2))
- **ngw-kit:** resolve createGeoJsonAdapter options override II ([c65f1ee](https://github.com/nextgis/nextgis_frontend/commit/c65f1eeb2dd0974980c70455d142dba427081521))
- **ngw-kit:** webmapLayerItem options ([154d3b2](https://github.com/nextgis/nextgis_frontend/commit/154d3b201df153e9d17653fc4acd1fe8a2af9ebf))
- **nngw-kit:** resolve create geojson adapter options override ([fba851e](https://github.com/nextgis/nextgis_frontend/commit/fba851effec4402565c8c3b31ce1eaba2b0b590f))
- **ol:** css control fixes ([98f6d13](https://github.com/nextgis/nextgis_frontend/commit/98f6d13dc9af59a39b1b0a13cea24be3a2505759))
- **vuetify:** NgwLayersList visibility for webmap root item ([4f940a8](https://github.com/nextgis/nextgis_frontend/commit/4f940a854a5054070acbf9d0416f059c9f19ae7d))
- **webmap:** add check for fitBounds extent ([c78ab3e](https://github.com/nextgis/nextgis_frontend/commit/c78ab3e900f3e069401fb23b5b7646aa5cbc8e7f))
- **webmap:** addLayer adapter options set ([2d24a53](https://github.com/nextgis/nextgis_frontend/commit/2d24a5387634bbccb79875186cc7a9cf090291f2))
- **webmap:** remove addLayer dublicate id ([81a4458](https://github.com/nextgis/nextgis_frontend/commit/81a4458b9b420382d112be181d829e08f783c82b))

### Features

- **cesium:** add Tileset3dAdapter ([c5306f9](https://github.com/nextgis/nextgis_frontend/commit/c5306f9b8bb3e37f287cbd4e3d33a04d93478e2b))
- **cesium:** change layers height on terrain change ([609ac9d](https://github.com/nextgis/nextgis_frontend/commit/609ac9ddae60eb3ac9085c9f29fa93f3aa5b13b4))
- **cesium:** extrude3d paint option ([c4ce679](https://github.com/nextgis/nextgis_frontend/commit/c4ce679cd15bbc87e362048dc007a85ce42516fd))
- **cesium:** fitBounds up tp terrain ([e890d9b](https://github.com/nextgis/nextgis_frontend/commit/e890d9b5ce449dc69c8b531c33b9ce6cb58b10b4))
- **cesium:** get extent of tileset3D ([017a69a](https://github.com/nextgis/nextgis_frontend/commit/017a69afa63cec3f2b1773fb643557a2a88fa363))
- **cesium:** set scene view from new adapter option ([c35e16d](https://github.com/nextgis/nextgis_frontend/commit/c35e16ded6036fccb2edb852bebd68f41fc899eb))
- **ngw-kit:** add addLayerOptionsPriority for createGeoJsonAdapter ([f6c563e](https://github.com/nextgis/nextgis_frontend/commit/f6c563e1bc1238206bb4ba3d8081971d078ef54d))
- **ngw-kit:** add baselayers from webmap; vuetify BaseLayerSelect ([74c0749](https://github.com/nextgis/nextgis_frontend/commit/74c074929c7da864a9097fc8176825894555e0a3))
- **ngw-kit:** add feature to getIdentifyItems ([9641c8e](https://github.com/nextgis/nextgis_frontend/commit/9641c8e8b0e67ece7186ba8a6803d109e6503afd))
- **ngw-kit:** make create basemap layer adapter universal ([bbd8c9a](https://github.com/nextgis/nextgis_frontend/commit/bbd8c9a77d527921909ae9b1bf10b3580c5fa600))
- **ngw-map:** add ngw layer from resource item object ([18fb9e1](https://github.com/nextgis/nextgis_frontend/commit/18fb9e105fe733b8e1e5736cfb3afeb8e5b9e84c))
- **vue:** VueNgwControl from string kind option ([1050be8](https://github.com/nextgis/nextgis_frontend/commit/1050be8d7488713e10869e1060e76a8da313d21f))
- **webmap:** add async control in correct order ([c2eaab3](https://github.com/nextgis/nextgis_frontend/commit/c2eaab3a0d720a6b6d32fc0d6b2c76bc37e93a8f))
- **webmap:** layer adapter waitFullLoad and crossOrigin new options ([08c6b82](https://github.com/nextgis/nextgis_frontend/commit/08c6b827f6a3e5728d8b17a9c305f32cd2b28039))

### BREAKING CHANGES

- **ngw-kit:** rename NgwKit.utils.getIdentifyGeoJsonParams > NgwKit.utils.getIdentifyItems

## [0.30.2](https://github.com/nextgis/nextgis_frontend/compare/v0.30.1...v0.30.2) (2020-04-30)

### Bug Fixes

- **ngw-kit:** return raster_layer resource support ([76a435f](https://github.com/nextgis/nextgis_frontend/commit/76a435fb43d82ea8be616347010a8bd1214f106b))

## [0.30.1](https://github.com/nextgis/nextgis_frontend/compare/v0.30.0...v0.30.1) (2020-04-30)

### Bug Fixes

- **cesium:** cesium geojson layer style ([5f6e439](https://github.com/nextgis/nextgis_frontend/commit/5f6e43937bb9397237c43abccce5889a710716fb))
- **vue:** selection for items with properties and tree ([e2f72df](https://github.com/nextgis/nextgis_frontend/commit/e2f72df0c1800e7595c7e3e8342f15841f897eea))
- **webmap:** get layers method only string keys ([e0182c9](https://github.com/nextgis/nextgis_frontend/commit/e0182c95c81f5b76605f569bcbf2826937909889))

### Features

- **cesium:** add scale and rotate for 3d model adapter ([c6c67c1](https://github.com/nextgis/nextgis_frontend/commit/c6c67c16356a08a434f9f5482d8fa6bc0b693091))
- **ngw-kit:** extensibility increased ([77bdaf7](https://github.com/nextgis/nextgis_frontend/commit/77bdaf7df43124811a8847cad348fe6bdae6d1ed))
- **ngw-kit:** new approach to extend adapters for any resource classes ([4521db5](https://github.com/nextgis/nextgis_frontend/commit/4521db5238a380e52916f3fd8ba3f4aa3e95889a))
- **webmap:** update layer adapter options ([b0262ef](https://github.com/nextgis/nextgis_frontend/commit/b0262eff0db1ee56192bb410e8e1128cdc8b167b))

### Performance Improvements

- **ngw-kit:** abort BBOX request on map movestart ([af72df0](https://github.com/nextgis/nextgis_frontend/commit/af72df00a095ad07c0a5b495af41d8cd1dda1b90))
- **ngw-kit:** default limit to load large vector layer data ([1e88276](https://github.com/nextgis/nextgis_frontend/commit/1e8827674db30d654b6ce6c0018171b4b15db12b))

# [0.30.0](https://github.com/nextgis/nextgis_frontend/compare/v0.29.11...v0.30.0) (2020-04-23)

### Bug Fixes

- **ngw-connect:** properly abort request on cancel ([9ea9859](https://github.com/nextgis/nextgis_frontend/commit/9ea98591679584d7e23ef47a8bca5c4558527db4))

## [0.29.11](https://github.com/nextgis/nextgis_frontend/compare/v0.29.10...v0.29.11) (2020-04-22)

### Features

- **cancelable-promise:** throw CancelError instead of onCancel callback ([7b7ef11](https://github.com/nextgis/nextgis_frontend/commit/7b7ef112db2ead4fc02bac14eb61534d570b8a65))

### Performance Improvements

- **mapbox:** vector layer click event prevent by order ([e7901da](https://github.com/nextgis/nextgis_frontend/commit/e7901da34935e347de05aaf0798eb1e5dfda11ff))

### BREAKING CHANGES

- **cancelable-promise:** Removed onCancel argument from CancelablePromise. Now you should handle catch CancelError

## [0.29.10](https://github.com/nextgis/nextgis_frontend/compare/v0.29.9...v0.29.10) (2020-04-17)

### Bug Fixes

- **ngw-kit:** no load date for geojson layer if data ([4faf698](https://github.com/nextgis/nextgis_frontend/commit/4faf6988e39509af2cb8e03725741d4e0b00ad55))
- **ngw-ol:** container style ([995b409](https://github.com/nextgis/nextgis_frontend/commit/995b409e5b70bb6a750afb39dd42745d562b4b88))
- **ol:** geojson label null field ([1b93b27](https://github.com/nextgis/nextgis_frontend/commit/1b93b275566f4f2c32ba9c114fea3a0fdc3dc77b))

## [0.29.9](https://github.com/nextgis/nextgis_frontend/compare/v0.29.8...v0.29.9) (2020-04-16)

### Bug Fixes

- **ngw-orm:** vector resource geometry ([126dea7](https://github.com/nextgis/nextgis_frontend/commit/126dea73e73cf161ce6a6e88b08dde748d53ad09))

## [0.29.8](https://github.com/nextgis/nextgis_frontend/compare/v0.29.7...v0.29.8) (2020-04-16)

### Bug Fixes

- **ngw-orm:** remove console log ([345065b](https://github.com/nextgis/nextgis_frontend/commit/345065b02bbaf6f708c323ba8fea20192b99ae6c))
- **ngw-orm:** return sync resource ([d65548b](https://github.com/nextgis/nextgis_frontend/commit/d65548bcfded0a4fe8d5e7733b171fb8236af25f))

## [0.29.7](https://github.com/nextgis/nextgis_frontend/compare/v0.29.6...v0.29.7) (2020-04-16)

**Note:** Version bump only for package root

## [0.29.6](https://github.com/nextgis/nextgis_frontend/compare/v0.29.5...v0.29.6) (2020-04-16)

### Bug Fixes

- **ngw-connector:** improve for node ([cc5ead7](https://github.com/nextgis/nextgis_frontend/commit/cc5ead7d298a6dd557988a9f4ed9bba361a013d9))

## [0.29.5](https://github.com/nextgis/nextgis_frontend/compare/v0.29.4...v0.29.5) (2020-04-15)

### Bug Fixes

- **leaflet:** RemoteTileLayer mixin removeTile method ([af72b2b](https://github.com/nextgis/nextgis_frontend/commit/af72b2b420cb951f52b6ce56701f3e3bbbdb475d))
- **ngw:** create async adapter for webmap ([40aeb07](https://github.com/nextgis/nextgis_frontend/commit/40aeb07f4ddce2462ea82b30f8b91009535e8531))
- **ngw-connector:** getResourceByKeyname cache ([20fae26](https://github.com/nextgis/nextgis_frontend/commit/20fae266d240d51af7fe9e9a9af4f84d286f8cc2))

### Features

- eslint no-dupe off; object utils; propertiesFilter generic ([20200e7](https://github.com/nextgis/nextgis_frontend/commit/20200e79a3c7e8e45f51e6999864b9fde47d9b54))

### Performance Improvements

- **ngw-connector:** getResourceByKeyname one request ([23e0706](https://github.com/nextgis/nextgis_frontend/commit/23e0706d22502ec14a4383abe87b9bae2e4e8d26))

## [0.29.4](https://github.com/nextgis/nextgis_frontend/compare/v0.29.3...v0.29.4) (2020-04-10)

### Bug Fixes

- **cesium:** remove default imagery provider ([cb7d7d2](https://github.com/nextgis/nextgis_frontend/commit/cb7d7d290bf3ebc58eebbdb978150a7e7fff7ace))
- **ngw:** return support for vector layer adapter ([25f19ae](https://github.com/nextgis/nextgis_frontend/commit/25f19aef91ed361a7fc2fe96123fa4f5833df755))

### Features

- **utils:** update string util ([2bf9a92](https://github.com/nextgis/nextgis_frontend/commit/2bf9a9217ade47a19426d62a80969f9173900651))
- **vue:** VueNgwMap add onLoad event ([d2a1ecf](https://github.com/nextgis/nextgis_frontend/commit/d2a1ecf296fd001b4307179b70749811ee5e00e1))

## [0.29.3](https://github.com/nextgis/nextgis_frontend/compare/v0.29.2...v0.29.3) (2020-04-02)

### Features

- **ngw-connector:** more improvement for Node ([c3af356](https://github.com/nextgis/nextgis_frontend/commit/c3af356f00e7095f50c463e12692b12bea605e6f))

## [0.29.2](https://github.com/nextgis/nextgis_frontend/compare/v0.29.1...v0.29.2) (2020-04-01)

### Bug Fixes

- **ngw-connector:** improve compatibility with Node ([7b653f5](https://github.com/nextgis/nextgis_frontend/commit/7b653f559f7ecb681d0059ac42a9aecb543fbb90))

## [0.29.1](https://github.com/nextgis/nextgis_frontend/compare/v0.29.0...v0.29.1) (2020-03-30)

### Bug Fixes

- **build:** control-container extract css ([05d96c8](https://github.com/nextgis/nextgis_frontend/commit/05d96c8a4f4861a666244139a5903b2deb34194b))
- **mapbox:** fix geojson adapter clean method ([a5138b6](https://github.com/nextgis/nextgis_frontend/commit/a5138b6fdd4047b3c0cc8422b3bdca33cea0e951))

### Features

- **ngw-connector:** add item_extent interface ([78f0cdd](https://github.com/nextgis/nextgis_frontend/commit/78f0cdd082ec2550bc9a442d05addaadd02f7aae))
- **ngw-connector:** new query option for response cache ([d249605](https://github.com/nextgis/nextgis_frontend/commit/d249605823a63a0b1f6b3f242b15c06fe70bd9a3))

# [0.29.0](https://github.com/nextgis/nextgis_frontend/compare/v0.28.3...v0.29.0) (2020-03-22)

### Bug Fixes

- **properties-filte:** allow any chars for `like` and `ilike` search ([6b5b60d](https://github.com/nextgis/nextgis_frontend/commit/6b5b60d7985abb01093b649073c6e0a088f7fe0e))
- **properties-filter:** repair like and ilike operations ([ff208e0](https://github.com/nextgis/nextgis_frontend/commit/ff208e00f52fb592df32af95a6bd0cfdf04dfb65))

### chore

- build; eslint ([97e3b07](https://github.com/nextgis/nextgis_frontend/commit/97e3b07da07b57373e6861ab6e2d6f9b60a6ec2c))

### BREAKING CHANGES

- code formatting rules changed to prettier 2.0 compatibility

## [0.28.3](https://github.com/nextgis/nextgis_frontend/compare/v0.28.2...v0.28.3) (2020-03-19)

### Bug Fixes

- **examples:** repair examples ([e739de7](https://github.com/nextgis/nextgis_frontend/commit/e739de7c52c09ba17ddcf007c2604cc1e2a0e0ba))
- **ngw:** get geojson request options ([015cffc](https://github.com/nextgis/nextgis_frontend/commit/015cffc415b272f0dace009e192ef7986c699138))
- **ngw:** order_by param ([dd161fc](https://github.com/nextgis/nextgis_frontend/commit/dd161fc8d3536fe733f2c21427f897ae4d44f60f))

### Features

- **cesium:** pin paint implementation for geojson layer ([7fadb6d](https://github.com/nextgis/nextgis_frontend/commit/7fadb6d6f6a7ae8dfc0449ded1c1595ebba476ed))
- **ngw:** option to create popup content from item ([3c4a809](https://github.com/nextgis/nextgis_frontend/commit/3c4a809dc7cd9045e3ed1622b1eea0036e5205a1))
- **paint:** implement of `match`-decision expression ([cc92624](https://github.com/nextgis/nextgis_frontend/commit/cc92624c45819334b6b815dc84aed9978b784b3a))
- add library `@nextgis/paint` ([99391ec](https://github.com/nextgis/nextgis_frontend/commit/99391ec1ac9fd80508816417d9eb2ae0fd734340))

## [0.28.2](https://github.com/nextgis/nextgis_frontend/compare/v0.28.1...v0.28.2) (2020-03-12)

**Note:** Version bump only for package root

## [0.28.1](https://github.com/nextgis/nextgis_frontend/compare/v0.28.0...v0.28.1) (2020-03-12)

**Note:** Version bump only for package root

# [0.28.0](https://github.com/nextgis/nextgis_frontend/compare/v0.27.1...v0.28.0) (2020-03-12)

### Features

- **cesium:** geojson adapter paint ([657b411](https://github.com/nextgis/nextgis_frontend/commit/657b411f1efb9835ff9f9255c47424179e3b3caa))
- **webmap:** paint from expressions ([126a191](https://github.com/nextgis/nextgis_frontend/commit/126a191a540e12ac7ff74471a110c1fd04340516))
- add library `@nextgis/properties-filter` ([0902366](https://github.com/nextgis/nextgis_frontend/commit/09023669c963ddb4e0a319400397e5f320620573))
- **webmap:** paint from properties filter ([6645e46](https://github.com/nextgis/nextgis_frontend/commit/6645e467f1be79c0a2ed02fed65a62b5850daf70))

### BREAKING CHANGES

- **webmap:** New Paint specification may cause problems with types
- `propertiesFilter` removed from `@nextgis/utils`

## [0.27.1](https://github.com/nextgis/nextgis_frontend/compare/v0.27.0...v0.27.1) (2020-03-10)

### Bug Fixes

- **mapbox:** resolve geojson selection-filter conflict ([f0abd87](https://github.com/nextgis/nextgis_frontend/commit/f0abd87005176192efeac8c40bdc1a4398909eb6))

### Features

- add library `@nextgis/cancelable-promise` ([5227983](https://github.com/nextgis/nextgis_frontend/commit/5227983e03b0a5aa5807002f63914fa2d23154b0))
- add library `@nextgis/control-container` ([e68afeb](https://github.com/nextgis/nextgis_frontend/commit/e68afeb5efb1e40bf20df2effa805fe80c437478))
- add library `@nextgis/dom` ([82a645d](https://github.com/nextgis/nextgis_frontend/commit/82a645d213d0b9ef1bb3c443dc28a94866c2884b))
- **cesium:** add mapAdapter listeners and getBounds method ([3033475](https://github.com/nextgis/nextgis_frontend/commit/3033475bc1cc519efe08f18e9e741750d35a0f25))
- **control:** add universal zoom control ([1ffc089](https://github.com/nextgis/nextgis_frontend/commit/1ffc089942f1709f82cec8398d301503819be718))
- **demo:** add search for left sidebar ([d72132d](https://github.com/nextgis/nextgis_frontend/commit/d72132dc2385d8982e6a3ec91cd76c1005ed2836))

# [0.27.0](https://github.com/nextgis/nextgis_frontend/compare/v0.26.0...v0.27.0) (2020-03-06)

### Bug Fixes

- **ngw-map:** not block when error on add qms layer ([d06ac88](https://github.com/nextgis/nextgis_frontend/commit/d06ac88cc6088e16c38c47ef247905e84e0a5283))

### Features

- **ngw-kit:** add bbox strategy for large vector layer ([da6533b](https://github.com/nextgis/nextgis_frontend/commit/da6533b76eaf5184114ac233fa275d2398cfdf5b))
- **utils:** create universal MapControlContainer ([2f07100](https://github.com/nextgis/nextgis_frontend/commit/2f07100b8a9b178533d5e3ee17b8759d8eb62866))
- **vuetify:** allow VTree scopes for NgwLayersList ([8718f9b](https://github.com/nextgis/nextgis_frontend/commit/8718f9b6e114714523b3476a97b23934c31f2bb4))

### Performance Improvements

- **ngw-kit:** geojson adapter not blocked on data load ([1ceaf76](https://github.com/nextgis/nextgis_frontend/commit/1ceaf7688b9911727de5fa1b6fde9ae1f6b3da9e))

# [0.26.0](https://github.com/nextgis/nextgis_frontend/compare/v0.25.8...v0.26.0) (2020-03-01)

### Features

- add WmsLayerAdapter ([c57b66d](https://github.com/nextgis/nextgis_frontend/commit/c57b66d2278071a57182cb4dd554e370c63ffa06))

## [0.25.8](https://github.com/nextgis/nextgis_frontend/compare/v0.25.7...v0.25.8) (2020-02-29)

**Note:** Version bump only for package root

## [0.25.7](https://github.com/nextgis/nextgis_frontend/compare/v0.25.6...v0.25.7) (2020-02-24)

**Note:** Version bump only for package root

## [0.25.6](https://github.com/nextgis/nextgis_frontend/compare/v0.20.5...v0.25.6) (2020-02-24)

**Note:** Version bump only for package root

## [0.25.5](https://github.com/nextgis/nextgis_frontend/compare/v0.25.4...v0.25.5) (2020-02-20)

### Bug Fixes

- rename Clipboard ([759f55a](https://github.com/nextgis/nextgis_frontend/commit/759f55ad35928f5212d8ed8bfaccdbebcb35246a))
- **demo:** remove layer id from ngw properties filter example ([4c3c625](https://github.com/nextgis/nextgis_frontend/commit/4c3c6253a47a4e1e55d3b19c5a75787d96705e69))
- **mapbox:** geojson getFeatures method return whole source data ([d47f893](https://github.com/nextgis/nextgis_frontend/commit/d47f8932d63c8a6d056d50aad351026464128595))
- **webmap:** ZoomState may be only integer ([c130469](https://github.com/nextgis/nextgis_frontend/commit/c13046908d63d549e3f221efc538c55d49a36450))

### Features

- **ngw-connector:** make library polymorphic for both node and browser ([b3bd42e](https://github.com/nextgis/nextgis_frontend/commit/b3bd42e1ebc3880edfecb6713d0d17166e9beed0))
- **ngw-kit:** new addNgwLayer resource option for keyname or resourceId ([f1eefd2](https://github.com/nextgis/nextgis_frontend/commit/f1eefd2703dc16126ef4b0a933a86b9a34d594a7))

### Performance Improvements

- **mapbox:** upgrade layer ordering ([58a0db0](https://github.com/nextgis/nextgis_frontend/commit/58a0db08c0fa123ede4ef0d9fc7d9e1e9b3a6526))

## [0.25.4](https://github.com/nextgis/nextgis_frontend/compare/v0.25.3...v0.25.4) (2020-02-07)

### wip

- **util:** move CancelablePromise to util ([6f7f24c](https://github.com/nextgis/nextgis_frontend/commit/6f7f24c8c3046731b35bae28de20ab6452dbb9c8))

### BREAKING CHANGES

- **util:** CancelablePromise has been removed from ngw-connecter. Now you should do this: import {CancelablePromise} from '@nextgis/utils;'

## [0.25.3](https://github.com/nextgis/nextgis_frontend/compare/v0.25.2...v0.25.3) (2020-02-07)

### Features

- **example:** new ngw_layer_properties_filter example ([066f13f](https://github.com/nextgis/nextgis_frontend/commit/066f13f4ef023f6629f1a7fc2639f8af123cce87))
- **ngw:** conditions and nesting for filtering ngw feature layer ([bc7cc34](https://github.com/nextgis/nextgis_frontend/commit/bc7cc344d83d1769476e28cb87d595a9d25d0ebd))
- **util:** create typeHelpers utils ([14ad5ec](https://github.com/nextgis/nextgis_frontend/commit/14ad5ecdfec47aae2e8e5ae6cd78871ff10d2a92))

## [0.25.2](https://github.com/nextgis/nextgis_frontend/compare/v0.25.1...v0.25.2) (2020-02-05)

**Note:** Version bump only for package root

## [0.25.1](https://github.com/nextgis/nextgis_frontend/compare/v0.25.0...v0.25.1) (2020-02-05)

### Bug Fixes

- **mapbox:** disable mapbox image layer ([421a69f](https://github.com/nextgis/nextgis_frontend/commit/421a69f2e11313e8835c4d87e5091e4ef9f393d1))

### Features

- remove default MarkerLayerAdapter ([7398c1b](https://github.com/nextgis/nextgis_frontend/commit/7398c1bb61d43194ce4c7da635d386ad785ac57a))
- **demo:** add new example for simple resource table ([43fdf4f](https://github.com/nextgis/nextgis_frontend/commit/43fdf4f69898680872fedece44c812ca407d1d8b))

### BREAKING CHANGES

- `MARKER` layer adapter has been removed. Use `addLayer('GEOJSON', {data})` instead of `addLayer('MARKER', {lngLat})`

# [0.25.0](https://github.com/nextgis/nextgis_frontend/compare/v0.24.0...v0.25.0) (2020-02-03)

### Bug Fixes

- **mapbox:** geojson adapter select ([3563359](https://github.com/nextgis/nextgis_frontend/commit/35633593586642f8d52d0fe326ebbf8b117652b3))
- **mapbox:** geojson layer selection with nativeFilter option ([ffea714](https://github.com/nextgis/nextgis_frontend/commit/ffea714bc57ece601a400ca7aa5f506aebf5f4e2))
- **mapbox:** propertyFilter for selected vector data ([6eaba47](https://github.com/nextgis/nextgis_frontend/commit/6eaba476e582af7f33e0b98d74457482a1fa0cf0))
- **mapbox:** set transformRequest option only then map is loaded ([9a2da0b](https://github.com/nextgis/nextgis_frontend/commit/9a2da0b3c11ed1f8b44d655590687fc66f51c36e))
- **mapbox:** transformRequests hotfix ([99ba257](https://github.com/nextgis/nextgis_frontend/commit/99ba2570ae1e519e4f7ea941514c342e7039b3da))
- **ngw:** ngw webmap resource ordering ([f859ddb](https://github.com/nextgis/nextgis_frontend/commit/f859ddbe4e8bfa53c30cd90bef33cc359d81b472))
- **ol:** no vector layer label for undefined property ([8087662](https://github.com/nextgis/nextgis_frontend/commit/80876629688c664edc6a5c7c1f5452a0b38e0cf7))
- **util:** arrayCompare typecasting ([3cca72c](https://github.com/nextgis/nextgis_frontend/commit/3cca72cdcae150829a58754a2efbe51cd6c4517f))
- **vue:** NgwLayersList webmap visibility ([919bc4e](https://github.com/nextgis/nextgis_frontend/commit/919bc4e5dd971f0f9ed501bab4266eaab8da5037))
- **vue:** saveselection of webmap in NgwLayersList ([6270793](https://github.com/nextgis/nextgis_frontend/commit/6270793f23d4c01f9a928a868301c36d53502bc2))
- **vue:** VueNgwLeaflet default icons for FF ([713d29e](https://github.com/nextgis/nextgis_frontend/commit/713d29e1054bdc21912b7b6b4a68456ca6845bdc))
- **webmap:** not use ordering for layer id ([cd09734](https://github.com/nextgis/nextgis_frontend/commit/cd0973490a2c6ca0673bd01059056dd5fd68d866))

### Features

- **ngw:** add support for `qgis_raster_style` ([959e901](https://github.com/nextgis/nextgis_frontend/commit/959e9014364947acbbbe768157d8cb5ab6d0c3ba))
- **ol:** implement labelField options for OL geojson adapter ([cd0fbf1](https://github.com/nextgis/nextgis_frontend/commit/cd0fbf145a89a07bb934ec77a21c130e0eb7eba8))
- **ol:** implemented getBounds method for OlMapAdapter ([42e9a18](https://github.com/nextgis/nextgis_frontend/commit/42e9a1835d76e211055fc66fab7ba709f4e923f9))
- **ol:** labeling for circle layer paint ([1b0c87c](https://github.com/nextgis/nextgis_frontend/commit/1b0c87c10afe49195464d346634ec1cf88bd49b8))
- **util:** add arrayCompare util ([9442c01](https://github.com/nextgis/nextgis_frontend/commit/9442c01e17dc894e97580cf32b882567066a9004))
- **util:** add debounce util ([fd45455](https://github.com/nextgis/nextgis_frontend/commit/fd45455b061b2bc6186f865d4d0a3aa13d57e01d))
- **util:** move properties filter to utils library ([4099706](https://github.com/nextgis/nextgis_frontend/commit/40997068f633faf75f15011721d9aaa5f11343dd))
- **vue:** NgwLayersList watch ngwMap change ([b2bfd34](https://github.com/nextgis/nextgis_frontend/commit/b2bfd349c86e934194424ebedf05ee9d24a6a51f))
- **webmap:** add `getBoundsPoly` webmap util ([22cb565](https://github.com/nextgis/nextgis_frontend/commit/22cb5654e6a2c2c8b84d32581faed0b293570cc2))
- **webmap:** nesting for propertiesFilter utility ([28cb9ed](https://github.com/nextgis/nextgis_frontend/commit/28cb9ed583ec96fec675f8f6c63ec18c1fe030de))
- **webmap:** update PropertiesFilter interface ([c6bb69b](https://github.com/nextgis/nextgis_frontend/commit/c6bb69b948f660a0f8a522c8347176baa293380c))

### Performance Improvements

- **mapbox:** selection with PropertiesFilter ([e6e52e1](https://github.com/nextgis/nextgis_frontend/commit/e6e52e151f1662bb889cf89b349d566c100a2bdc))

### BREAKING CHANGES

- **util:** Use `import { propertiesFilter } from '@nextgis/utils';` instead of `Webmap.utils.propertiesFilter`

## [0.24.2](https://github.com/nextgis/nextgis_frontend/compare/v0.24.1...v0.24.2) (2020-01-14)

### Bug Fixes

- **mapbox:** transformRequests hotfix ([99ba257](https://github.com/nextgis/nextgis_frontend/commit/99ba2570ae1e519e4f7ea941514c342e7039b3da))

## [0.24.1](https://github.com/nextgis/nextgis_frontend/compare/v0.15.4...v0.24.1) (2020-01-14)

### Bug Fixes

- **mapbox:** set transformRequest option only then map is loaded ([9a2da0b](https://github.com/nextgis/nextgis_frontend/commit/9a2da0b3c11ed1f8b44d655590687fc66f51c36e))
- **ol:** no vector layer label for undefined property ([8087662](https://github.com/nextgis/nextgis_frontend/commit/80876629688c664edc6a5c7c1f5452a0b38e0cf7))

### Features

- **ol:** implement labelField options for OL geojson adapter ([cd0fbf1](https://github.com/nextgis/nextgis_frontend/commit/cd0fbf145a89a07bb934ec77a21c130e0eb7eba8))
- **ol:** implemented getBounds method for OlMapAdapter ([42e9a18](https://github.com/nextgis/nextgis_frontend/commit/42e9a1835d76e211055fc66fab7ba709f4e923f9))
- **ol:** labeling for circle layer paint ([1b0c87c](https://github.com/nextgis/nextgis_frontend/commit/1b0c87c10afe49195464d346634ec1cf88bd49b8))
- **webmap:** add `getBoundsPoly` webmap util ([22cb565](https://github.com/nextgis/nextgis_frontend/commit/22cb5654e6a2c2c8b84d32581faed0b293570cc2))

# [0.24.0](https://github.com/nextgis/nextgis_frontend/compare/v0.22.0...v0.24.0) (2020-01-11)

### BREAKING CHANGES

- Use import VueNgwMap from '@nextgis/vue-ngw-leaflet' instead of @nextgis/vue-ngw-map, vue-ngw-map is now has only abstract class for export (without any map framework). Also you can importVueNgwMap component from @nextgis/vue-ngw-mapbox and @nextgis/vue-ngw-ol.

# [0.23.0](https://github.com/nextgis/nextgis_frontend/compare/v0.22.0...v0.23.0) (2020-01-11)

### Documentation

- update changelog ([b8fe281](https://github.com/nextgis/nextgis_frontend/commit/b8fe281078b5db6593fe4a91214021ecbd5c5c2f))

### Features

- **vue:** split vue-ngw-map for leaflet, ol an mapbox adapters ([b9dcb88](https://github.com/nextgis/nextgis_frontend/commit/b9dcb880140480b3557cde7bb91e761741889bf5))

### BREAKING CHANGES

- Сhanged approach to writing commit messages. Read [convention](https://github.com/nextgis/nextgis_frontend/blob/master/.github/commit-convention.md)
