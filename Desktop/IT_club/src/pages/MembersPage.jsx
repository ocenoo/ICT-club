import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { collection, getDocs } from "firebase/firestore";
import { db } from '@/firebase';
import { User, School, Mail, Star } from 'lucide-react';
import { Card } from '@/components/ui/card';

const MembersPage = () => {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMembers = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "members"));
        const memberList = querySnapshot.docs.map(doc => doc.data());
        setMembers(memberList);
      } catch (error) {
        console.error("Error fetching members:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchMembers();
  }, []);

  return (
    <div className="py-24 bg-brand-light-gray min-h-screen">
      <Helmet>
        <title>Members - Viva ICT Club</title>
        <meta name="description" content="Meet the registered members of the ICT Club." />
      </Helmet>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl font-extrabold text-brand-dark">Registered Members</h1>
          <p className="mt-4 text-gray-600">See who’s part of our tech family at Viva College School.</p>
        </motion.div>

        {loading ? (
          <div className="text-center text-gray-500">Loading members...</div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {members.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <Card className="bg-white rounded-3xl p-6 shadow-md hover:shadow-xl transition">
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold text-brand-dark flex items-center">
                      <User className="h-5 w-5 mr-2 text-brand-blue" />
                      {member.fullName}
                    </h3>
                    <p className="text-gray-600 flex items-center">
                      <Mail className="h-4 w-4 mr-2 text-gray-400" />
                      {member.email}
                    </p>
                    <p className="text-gray-600 flex items-center">
                      <School className="h-4 w-4 mr-2 text-gray-400" />
                      {member.classLevel}
                    </p>
                    {member.interests && (
                      <p className="text-gray-600 flex items-start">
                        <Star className="h-4 w-4 mr-2 text-yellow-500 mt-1" />
                        {member.interests}
                      </p>
                    )}
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MembersPage;
