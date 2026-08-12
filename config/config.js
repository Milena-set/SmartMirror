/* Config Sample
 *
 * For more information on how you can configure this file
 * see https://docs.magicmirror.builders/configuration/introduction.html
 * and https://docs.magicmirror.builders/modules/configuration.html
 *
 * You can use environment variables using a `config.js.template` file instead of `config.js`
 * which will be converted to `config.js` while starting. For more information
 * see https://docs.magicmirror.builders/configuration/introduction.html#enviromnent-variables
 */
let config = {
	address: "localhost",	// Address to listen on, can be:
							// - "localhost", "127.0.0.1", "::1" to listen on loopback interface
							// - another specific IPv4/6 to listen on a specific interface
							// - "0.0.0.0", "::" to listen on any interface
							// Default, when address config is left out or empty, is "localhost"
	port: 8080,
	basePath: "/",	// The URL path where MagicMirror² is hosted. If you are using a Reverse proxy
									// you must set the sub path here. basePath must end with a /
	ipWhitelist: ["127.0.0.1", "::ffff:127.0.0.1", "::1"],	// Set [] to allow all IP addresses
									// or add a specific IPv4 of 192.168.1.5 :
									// ["127.0.0.1", "::ffff:127.0.0.1", "::1", "::ffff:192.168.1.5"],
									// or IPv4 range of 192.168.3.0 --> 192.168.3.15 use CIDR format :
									// ["127.0.0.1", "::ffff:127.0.0.1", "::1", "::ffff:192.168.3.0/28"],

	useHttps: false,			// Support HTTPS or not, default "false" will use HTTP
	httpsPrivateKey: "",	// HTTPS private key path, only require when useHttps is true
	httpsCertificate: "",	// HTTPS Certificate path, only require when useHttps is true

	language: "de",
	locale: "de-DE",   // this variable is provided as a consistent location
			   // it is currently only used by 3rd party modules. no MagicMirror code uses this value
			   // as we have no usage, we  have no constraints on what this field holds
			   // see https://en.wikipedia.org/wiki/Locale_(computer_software) for the possibilities

	logLevel: ["INFO", "LOG", "WARN", "ERROR"], // Add "DEBUG" for even more logging
	timeFormat: 24,
	units: "metric",

	modules: [
		{
			module: "alert",
		},
		{
			module: "updatenotification",
			position: "top_bar"
		},
		{
			module: "clock",
			position: "top_left"
		},
		{
			module: "calendar",
			header: "Feiertage",
			position: "top_left",
			config: {
			 	broadcastPastEvents: true,	
				calendars: [
					{
						url: "https://www.calendarlabs.com/ical-calendar/ics/76/Germany_Holidays.ics",
						name: "feiertage",
                				color: "red"
					}
				]    	
                	}			
        	},		
		{		

    			module: "MMM-CalendarExt3",
    			position: "bottom_left",
    			title: "",
    			config: {
        			mode: "month",
        			instanceId: "basicCalendar",
        			locale: "de-DE",
        			firstDayOfWeek: 1,
        			maxEventLines: 1,
 				weeks: 2,
        			calendarSet: ["feiertage"]
    			}
		},
	
		{
				module:"compliments",
        			position:"lower_third"		
					
		},
		
                {
 
  			module: "weather",
                        position: "top_right",
 			header: "Frankfurt Wetter",                        
			config: {
                        	weatherProvider: "openmeteo",
                                type: "current",
                                lat: 50.1109,
        			lon: 8.6821
                                
                              }
				
                        },
                      	{
                        
    				module: "weather",
    				position: "top_right",
    				header: "Vorhersage",
    				config: {
        				weatherProvider: "openmeteo",
        				type: "forecast",
        				lat: 50.1109,
                                	lon: 8.6821
    				}
			},
			{
                        	module: "newsfeed",
      				position: "bottom_bar",
      				config: {
        				feeds: [
          				{
            					title: "Tagesschau",
            					url: "https://www.tagesschau.de/infoservices/alle-meldungen-100~rss2.xml"
          				}
        			], 
                                
                		showSourceTitle: true,
        			showPublishDate: true,
        			broadcastNewsFeeds: true,
        			broadcastNewsUpdates: true
      			}
    		},

  		{
    			module: "MMM-Meteosat",
    			position: "top_center",
    			header: "🌍 Meteosat Europa",
    			config: {
        			product: "geocolour",
        			cache: "m8",
        			updateInterval: 600000
    			}
		},

  		
    			
			

		
		{
		  	module: "MMM-PublicTransportHafas",
    			position: "bottom_right",
    			header: "Frankfurt Hbf",
    			config: {
        			stationID: "3000010",
        			stationName: "Frankfurt (Main) Hauptbahnhof",
 				hafasProfile: "rmv",
 				timeToStation: 0,
        			maxUnreachableDepartures: 5,
                                maxReachableDepartures: 7,
                                showColoredLineSymbols: true,
                                displayLastUpdate: true
 				
    			}
		}
		]
		};


/*************** DO NOT EDIT THE LINE BELOW ***************/
if (typeof module !== "undefined") {
  module.exports = config;
}
