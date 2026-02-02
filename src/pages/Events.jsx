import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { motion } from 'framer-motion';
import { 
  Music, Calendar, MapPin, Clock, Users, 
  Accessibility, Armchair, CheckCircle2, Loader2
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';

const MOCK_EVENTS = [
  {
    id: 1,
    event_name: 'भजन संध्या',
    event_type: 'bhajan',
    description: 'पारंपरिक भजन और कीर्तन। सभी के लिए खुला।',
    venue: 'Bihar State Camp',
    sector: 'Bihar Camp Area',
    start_time: new Date(Date.now() + 4 * 60 * 60 * 1000).toISOString(),
    end_time: new Date(Date.now() + 6 * 60 * 60 * 1000).toISOString(),
    languages: ['Hindi', 'Bhojpuri'],
    accessibility: { wheelchair_accessible: true, seating_available: true, senior_friendly: true },
    registration_required: false,
    organizer: 'Bihar State Government'
  },
  {
    id: 2,
    event_name: 'Kumbh Art Festival',
    event_type: 'art_festival',
    description: 'Traditional and contemporary art exhibition featuring artists from across India.',
    venue: 'Cultural Complex',
    sector: 'Sector C',
    start_time: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
    end_time: new Date(Date.now() + 32 * 60 * 60 * 1000).toISOString(),
    languages: ['Hindi', 'English', 'Marathi'],
    accessibility: { wheelchair_accessible: true, seating_available: true, senior_friendly: true },
    registration_required: false,
    organizer: 'Maharashtra Tourism'
  },
  {
    id: 3,
    event_name: 'गीता प्रवचन',
    event_type: 'discourse',
    description: 'स्वामी विवेकानंद जी द्वारा श्रीमद्भगवद्गीता पर प्रवचन।',
    venue: 'Main Stage',
    sector: 'Sector A',
    start_time: new Date(Date.now() + 8 * 60 * 60 * 1000).toISOString(),
    end_time: new Date(Date.now() + 10 * 60 * 60 * 1000).toISOString(),
    languages: ['Hindi'],
    accessibility: { wheelchair_accessible: true, seating_available: true, senior_friendly: true },
    registration_required: true,
    capacity: 500,
    registered_count: 324,
    organizer: 'Kumbh Mela Authority'
  },
  {
    id: 4,
    event_name: 'Free Health Camp',
    event_type: 'health_camp',
    description: 'Free health checkup, BP monitoring, sugar test, eye checkup.',
    venue: 'Medical Center',
    sector: 'Sector B',
    start_time: new Date(Date.now() + 12 * 60 * 60 * 1000).toISOString(),
    end_time: new Date(Date.now() + 20 * 60 * 60 * 1000).toISOString(),
    languages: ['Hindi', 'Marathi', 'English'],
    accessibility: { wheelchair_accessible: true, seating_available: true, senior_friendly: true },
    registration_required: false,
    organizer: 'Health Department'
  }
];

export default function Events() {
  const [events, setEvents] = useState([]);
  const [registering, setRegistering] = useState(null);

  useEffect(() => {
    loadEvents();
  }, []);

  const loadEvents = async () => {
    const data = await base44.entities.Event.list();
    setEvents(data.length > 0 ? data : MOCK_EVENTS);
  };

  const getEventIcon = (type) => {
    switch (type) {
      case 'bhajan': return '🎵';
      case 'art_festival': return '🎨';
      case 'discourse': return '📖';
      case 'cultural': return '💃';
      case 'health_camp': return '🏥';
      case 'exhibition': return '🖼️';
      default: return '📅';
    }
  };

  const getEventColor = (type) => {
    switch (type) {
      case 'bhajan': return 'bg-amber-500';
      case 'art_festival': return 'bg-purple-500';
      case 'discourse': return 'bg-orange-500';
      case 'cultural': return 'bg-pink-500';
      case 'health_camp': return 'bg-green-500';
      default: return 'bg-blue-500';
    }
  };

  const handleRegister = async (eventId) => {
    setRegistering(eventId);
    await new Promise(r => setTimeout(r, 1500));
    setEvents(prev => prev.map(e => 
      e.id === eventId 
        ? { ...e, registered_count: (e.registered_count || 0) + 1, userRegistered: true }
        : e
    ));
    setRegistering(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-white pb-24">
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-4 py-6">
        <div className="max-w-lg mx-auto">
          <div className="flex items-center gap-3">
            <Music className="w-8 h-8" />
            <div>
              <h1 className="text-xl font-bold">कार्यक्रम</h1>
              <p className="text-sm text-indigo-100">Events & Activities</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-lg mx-auto px-4 py-6">
        <div className="space-y-4">
          {events.map((event, idx) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              <Card className="border-0 shadow-sm overflow-hidden">
                <div className={`${getEventColor(event.event_type)} p-4 text-white`}>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-3xl">{getEventIcon(event.event_type)}</span>
                      <div>
                        <h3 className="font-bold text-lg">{event.event_name}</h3>
                        <p className="text-sm opacity-90">{event.organizer}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <CardContent className="p-4">
                  <p className="text-sm text-gray-600 mb-3">{event.description}</p>

                  <div className="space-y-2 mb-3">
                    <div className="flex items-center gap-2 text-sm">
                      <MapPin className="w-4 h-4 text-gray-400" />
                      <span>{event.venue} • {event.sector}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Clock className="w-4 h-4 text-gray-400" />
                      <span>
                        {format(new Date(event.start_time), 'dd MMM, h:mm a')} - {format(new Date(event.end_time), 'h:mm a')}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-3">
                    {event.languages?.map(lang => (
                      <Badge key={lang} variant="outline" className="text-xs">{lang}</Badge>
                    ))}
                  </div>

                  {event.accessibility && (
                    <div className="flex gap-3 mb-3">
                      {event.accessibility.wheelchair_accessible && (
                        <span className="text-xs text-gray-500 flex items-center gap-1">
                          <Accessibility className="w-3 h-3" />
                          Wheelchair
                        </span>
                      )}
                      {event.accessibility.seating_available && (
                        <span className="text-xs text-gray-500 flex items-center gap-1">
                          <Armchair className="w-3 h-3" />
                          Seating
                        </span>
                      )}
                      {event.accessibility.senior_friendly && (
                        <Badge className="text-xs bg-green-100 text-green-700 border-0">
                          Senior Friendly
                        </Badge>
                      )}
                    </div>
                  )}

                  {event.registration_required && (
                    <div className="pt-3 border-t">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-gray-500">
                          <Users className="w-4 h-4 inline mr-1" />
                          {event.registered_count || 0}/{event.capacity} registered
                        </span>
                      </div>
                      
                      {event.userRegistered ? (
                        <Button disabled className="w-full bg-green-600">
                          <CheckCircle2 className="w-4 h-4 mr-2" />
                          पंजीकृत
                        </Button>
                      ) : (
                        <Button 
                          onClick={() => handleRegister(event.id)}
                          disabled={registering === event.id}
                          className="w-full"
                        >
                          {registering === event.id ? (
                            <Loader2 className="w-4 h-4 animate-spin mr-2" />
                          ) : null}
                          रजिस्टर करें
                        </Button>
                      )}
                    </div>
                  )}

                  {!event.registration_required && (
                    <div className="pt-3 border-t">
                      <Badge className="bg-green-100 text-green-700 border-0">
                        🎟️ No Registration Required
                      </Badge>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}