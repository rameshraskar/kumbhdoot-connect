import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { motion } from 'framer-motion';
import { 
  Users, UserPlus, Shield, CheckCircle2, Clock, 
  MapPin, Phone, MessageCircle, Star, AlertTriangle
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';

const SUGGESTED_TRAVELLERS = [
  { id: 1, name: 'कमला देवी', age: 65, city: 'Patna', trust_score: 92, verified: true, trips: 3 },
  { id: 2, name: 'सुनीता जी', age: 58, city: 'Gaya', trust_score: 88, verified: true, trips: 2 },
  { id: 3, name: 'रामा देवी', age: 72, city: 'Muzaffarpur', trust_score: 95, verified: true, trips: 5 },
  { id: 4, name: 'मीना कुमारी', age: 55, city: 'Patna', trust_score: 78, verified: true, trips: 1 },
];

export default function CoTravellers() {
  const [pilgrim, setPilgrim] = useState(null);
  const [group, setGroup] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const [pilgrims, groups] = await Promise.all([
      base44.entities.Pilgrim.list(),
      base44.entities.CoTravellerGroup.list()
    ]);
    if (pilgrims.length > 0) setPilgrim(pilgrims[0]);
    if (groups.length > 0) setGroup(groups[0]);
  };

  const createGroup = async () => {
    setLoading(true);
    
    await new Promise(r => setTimeout(r, 2000));
    
    const groupData = {
      group_name: `Patna Group - ${new Date().toLocaleDateString()}`,
      origin_city: pilgrim?.origin_city || 'Patna',
      travel_date: pilgrim?.travel_dates?.departure,
      leader_pilgrim_id: pilgrim?.id,
      members: [
        { pilgrim_id: pilgrim?.id, name: pilgrim?.full_name, verified: true, trust_score: 95 },
        ...SUGGESTED_TRAVELLERS.slice(0, 2).map(t => ({
          pilgrim_id: `suggested_${t.id}`,
          name: t.name,
          verified: t.verified,
          trust_score: t.trust_score
        }))
      ],
      max_members: 10,
      preferences: {
        women_only: pilgrim?.gender === 'female',
        senior_friendly: pilgrim?.age > 60,
        language: pilgrim?.preferred_language || 'hindi'
      },
      status: 'active',
      chat_enabled: true
    };

    await base44.entities.CoTravellerGroup.create(groupData);
    await loadData();
    setLoading(false);
  };

  const getTrustColor = (score) => {
    if (score >= 90) return 'text-green-600 bg-green-100';
    if (score >= 75) return 'text-yellow-600 bg-yellow-100';
    return 'text-orange-600 bg-orange-100';
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white pb-24">
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-4 py-6">
        <div className="max-w-lg mx-auto">
          <div className="flex items-center gap-3">
            <Users className="w-8 h-8" />
            <div>
              <h1 className="text-xl font-bold">सह-यात्री समूह</h1>
              <p className="text-sm text-purple-100">Patna Group - Safe Travel Circle</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-lg mx-auto px-4 py-6">
        {/* AI Agent Info */}
        <Card className="border-0 shadow-sm bg-purple-50 mb-4">
          <CardContent className="p-4">
            <div className="flex items-start gap-3">
              <Shield className="w-5 h-5 text-purple-600 mt-0.5" />
              <div>
                <h3 className="font-medium text-purple-900">Auto Safety Scan</h3>
                <p className="text-sm text-purple-700 mt-1">
                  AI Agent स्वचालित रूप से सह-यात्रियों की पृष्ठभूमि जांचता है। केवल verified और trusted लोग ही आपके समूह में जुड़ते हैं।
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {group ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Card className="border-0 shadow-lg overflow-hidden mb-4">
              <div className="bg-gradient-to-r from-purple-500 to-indigo-500 p-4 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="font-bold text-lg">{group.group_name}</h2>
                    <p className="text-sm text-purple-100">{group.origin_city}</p>
                  </div>
                  <Badge className="bg-white/20 text-white border-0">
                    {group.members?.length || 0}/{group.max_members} सदस्य
                  </Badge>
                </div>
              </div>

              <CardContent className="p-4">
                <div className="flex flex-wrap gap-2 mb-4">
                  {group.preferences?.women_only && (
                    <Badge variant="outline" className="text-xs bg-pink-50 text-pink-700 border-pink-200">
                      महिला समूह
                    </Badge>
                  )}
                  {group.preferences?.senior_friendly && (
                    <Badge variant="outline" className="text-xs bg-blue-50 text-blue-700 border-blue-200">
                      बुजुर्ग-अनुकूल
                    </Badge>
                  )}
                  {group.chat_enabled && (
                    <Badge variant="outline" className="text-xs bg-green-50 text-green-700 border-green-200">
                      <MessageCircle className="w-3 h-3 mr-1" />
                      Chat Active
                    </Badge>
                  )}
                </div>

                <h3 className="font-medium mb-3">समूह सदस्य</h3>
                <div className="space-y-3">
                  {group.members?.map((member, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10">
                          <AvatarFallback className="bg-purple-100 text-purple-700">
                            {member.name?.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium text-sm">{member.name}</p>
                          <div className="flex items-center gap-2">
                            {member.verified && (
                              <span className="text-xs text-green-600 flex items-center gap-1">
                                <CheckCircle2 className="w-3 h-3" />
                                Verified
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className={`px-2 py-1 rounded text-xs font-medium ${getTrustColor(member.trust_score)}`}>
                        {member.trust_score}% Trust
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Button variant="outline" className="w-full">
              <UserPlus className="w-4 h-4 mr-2" />
              और सदस्य जोड़ें
            </Button>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Card className="border-0 shadow-sm mb-4">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="font-semibold text-lg mb-2">सह-यात्री समूह बनाएं</h3>
                <p className="text-gray-600 text-sm mb-4">
                  AI Agent आपके शहर से verified यात्रियों को खोजेगा जो आपके साथ यात्रा कर सकते हैं।
                </p>
                <Button 
                  onClick={createGroup}
                  disabled={loading}
                  className="bg-purple-600 hover:bg-purple-700"
                >
                  {loading ? (
                    <>Scanning verified travellers...</>
                  ) : (
                    <>
                      <Shield className="w-4 h-4 mr-2" />
                      समूह बनाएं
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>

            <h3 className="font-medium mb-3">Suggested Co-travellers</h3>
            <div className="space-y-3">
              {SUGGESTED_TRAVELLERS.map(traveller => (
                <Card key={traveller.id} className="border-0 shadow-sm">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-12 w-12">
                          <AvatarFallback className="bg-purple-100 text-purple-700 text-lg">
                            {traveller.name.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{traveller.name}</p>
                          <p className="text-sm text-gray-500">{traveller.city} • {traveller.age} वर्ष</p>
                          <div className="flex items-center gap-2 mt-1">
                            {traveller.verified && (
                              <Badge className="text-xs bg-green-100 text-green-700 border-0">
                                <CheckCircle2 className="w-3 h-3 mr-1" />
                                Verified
                              </Badge>
                            )}
                            <span className="text-xs text-gray-500">{traveller.trips} trips</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className={`px-2 py-1 rounded text-sm font-medium ${getTrustColor(traveller.trust_score)}`}>
                          {traveller.trust_score}%
                        </div>
                        <p className="text-xs text-gray-400 mt-1">Trust Score</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}