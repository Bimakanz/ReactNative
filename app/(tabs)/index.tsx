import React from 'react';
import { Image, Text, ScrollView, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Menu, Panda, Medal, BarChart2, LayoutDashboard, BicepsFlexed, Croissant, Smile, Volleyball, MoveRight, Music, Tv, Film, Baby, Crown, Bell, Search } from 'lucide-react-native';

export default function index() {
  return (
    <SafeAreaView style={{ padding: 24 }}>
      <ScrollView  showsVerticalScrollIndicator={false}>
        {/* AWAL DARI HEADER */}
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <Image source={require('./../../assets/images/bideo-removebg-preview.png')} style={{ width: 100, height: 50 }} />

          <View style={{ flexDirection: 'row', justifyContent: 'flex-end', gap: 16, padding: 10 }}>
            <Search />
            <Bell />
            <TouchableOpacity>
              <Menu />
            </TouchableOpacity>
          </View>
        </View>
        {/* AKHIR DARI HEADER */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 24 }}>
          <View style={{ marginTop: 10, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 20 }}>
            <Text style={{ fontSize: 16, backgroundColor: '#eaeaea', padding: 10, borderRadius: 5 }}>Sleep</Text>
            <Text style={{ fontSize: 16, backgroundColor: '#eaeaea', padding: 10, borderRadius: 5 }}>Feel Good</Text>
            <Text style={{ fontSize: 16, backgroundColor: '#eaeaea', padding: 10, borderRadius: 5 }}>Energize</Text>
            <Text style={{ fontSize: 16, backgroundColor: '#eaeaea', padding: 10, borderRadius: 5 }}>Eat</Text>
            <Text style={{ fontSize: 16, backgroundColor: '#eaeaea', padding: 10, borderRadius: 5 }}>Relax</Text>
            <Text style={{ fontSize: 16, backgroundColor: '#eaeaea', padding: 10, borderRadius: 5 }}>Peak</Text>
            <Text style={{ fontSize: 16, backgroundColor: '#eaeaea', padding: 10, borderRadius: 5 }}>EPL</Text>
            <Text style={{ fontSize: 16, backgroundColor: '#eaeaea', padding: 10, borderRadius: 5 }}>Kids</Text>
          </View>
        </ScrollView>

        {/* AWAL DARI GAMBAR YANG BISA DI GESER */}
        <ScrollView horizontal
          showsHorizontalScrollIndicator={false}
          style={{ marginTop: 24 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 20 }}>
            <Image source={require('./../../assets/images/mati.jpg')} style={{ width: 300, height: 180, borderRadius: 10, }} />
            <Image source={require('./../../assets/images/mati2.jpg')} style={{ width: 300, height: 180, borderRadius: 10 }} />
            <Image source={require('./../../assets/images/mati3.jpg')} style={{ width: 300, height: 180, borderRadius: 10 }} />
          </View>
        </ScrollView>
        {/* AKHIR DARI GAMBAR YANG BISA DI GESER */}

        {/* AWAL SECTION ICON */}
        <View style={{ marginTop: 24 }}>
          <View
            style={{
              flexDirection: 'row',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              rowGap: 20,
            }}
          >

            {/* ICON ITEM */}
            <TouchableOpacity>
            <View style={{ alignItems: 'center', gap: 6 }}>
              <View
                style={{
                  width: 50,
                  height: 50,
                  borderRadius: 28,
                  borderWidth: 2,
                  borderColor: 'gray',
                  backgroundColor: '#eaeaea',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <Crown size={26} />
              </View>
              <Text style={{ fontSize: 12, fontWeight: '600' }}>Premier</Text>
            </View>
            </TouchableOpacity>


                
            <View style={{ width: '23%', alignItems: 'center', gap: 6 }}>
              <TouchableOpacity>
              <View
                style={{
                  width: 50,
                  height: 50,
                  borderRadius: 28,
                  borderWidth: 2,
                  borderColor: 'gray',
                  backgroundColor: '#eaeaea',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <Volleyball size={26} />
              </View>
              </TouchableOpacity>
              <Text style={{ fontSize: 12, fontWeight: '600' }}>Sport</Text>
            </View>

            <View style={{ alignItems: 'center', gap: 5 }}>
              <TouchableOpacity>
              <View
                style={{
                  width: 50,
                  height: 50,
                  borderRadius: 28,
                  borderWidth: 2,
                  borderColor: 'gray',
                  backgroundColor: '#eaeaea',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <Music size={26} />
              </View>
              </TouchableOpacity>
              <Text style={{ fontSize: 12, fontWeight: '600' }}>Music</Text>
            </View>

            <View style={{ width: '23%', alignItems: 'center', gap: 6 }}>
              <TouchableOpacity>
              <View
                style={{
                  width: 50,
                  height: 50,
                  borderRadius: 28,
                  borderWidth: 2,
                  borderColor: 'gray',
                  backgroundColor: '#eaeaea',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <Tv size={26} />
              </View>
              </TouchableOpacity>
              <Text style={{ fontSize: 12, fontWeight: '600' }}>Movie</Text>
            </View>


            <View style={{ alignItems: 'center', gap: 6 }}>
              <TouchableOpacity>
              <View
                style={{
                  width: 50,
                  height: 50,
                  borderRadius: 28,
                  borderWidth: 2,
                  borderColor: 'gray',
                  backgroundColor: '#eaeaea',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <Film size={26} />
              </View>
              </TouchableOpacity>
              <Text style={{ fontSize: 12, fontWeight: '600' }}>XXI</Text>
            </View>

            <View style={{ alignItems: 'center', gap: 6 }}>
              <TouchableOpacity>
              <View
                style={{
                  width: 50,
                  height: 50,
                  borderRadius: 28,
                  borderWidth: 2,
                  borderColor: 'gray',
                  backgroundColor: '#eaeaea',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <Panda size={26} />
              </View>
              </TouchableOpacity>
              <Text style={{ fontSize: 12, fontWeight: '600' }}>Kids</Text>
            </View>

            <View style={{ alignItems: 'center', gap: 6 }}>
              <TouchableOpacity>
              <View
                style={{
                  width: 50,
                  height: 50,
                  borderRadius: 28,
                  borderWidth: 2,
                  borderColor: 'gray',
                  backgroundColor: '#eaeaea',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <Medal size={26} />
              </View>
              </TouchableOpacity>
              <Text style={{ fontSize: 12, fontWeight: '600' }}>EPL</Text>
            </View>

            <View style={{ alignItems: 'center', gap: 6 }}>
              <TouchableOpacity>
              <View
                style={{
                  width: 50,
                  height: 50,
                  borderRadius: 28,
                  borderWidth: 2,
                  borderColor: 'gray',
                  backgroundColor: '#eaeaea',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <BicepsFlexed size={26} />
              </View>
              </TouchableOpacity>
              <Text style={{ fontSize: 12, fontWeight: '600' }}>Gym</Text>
            </View>

            <View style={{ alignItems: 'center', gap: 6 }}>
              <TouchableOpacity>
              <View
                style={{
                  width: 50,
                  height: 50,
                  borderRadius: 28,
                  borderWidth: 2,
                  borderColor: 'gray',
                  backgroundColor: '#eaeaea',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <Croissant size={26} />
              </View>
              </TouchableOpacity>
              <Text style={{ fontSize: 12, fontWeight: '600' }}>Foodies</Text>
            </View>

            <View style={{ alignItems: 'center', gap: 6 }}>
              <TouchableOpacity>
              <View
                style={{
                  width: 50,
                  height: 50,
                  borderRadius: 28,                                    
                  borderWidth: 2,
                  borderColor: 'gray',
                  backgroundColor: '#eaeaea',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <LayoutDashboard size={26} />
              </View>
              </TouchableOpacity>
              <Text style={{ fontSize: 12, fontWeight: '600' }}>Others</Text>
            </View>

          </View>
        </View>
        {/* AKHIR SECTION ICON */}

        <View style={{ marginTop: 24, marginBottom: 10, flexDirection: 'row', }}>
          <Text style={{ fontSize: 16, fontWeight: '600' }}>Pertandingan Hari Ini</Text>
          <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center', marginLeft: 'auto', borderRadius: 28, borderWidth: 1, borderColor: 'gray', padding: 6 }}>
            <MoveRight size={16} />
          </TouchableOpacity>
        </View>

        {/* GAMBAR GESER LAGI */}


        <ScrollView horizontal
          showsHorizontalScrollIndicator={false}>
          <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 20 }}>

            <View>
              <Image source={require('./../../assets/images/mati4.jpg')} style={{ width: 200, height: 100, borderRadius: 20 }} />
              <Text style={{ fontSize: 12, fontWeight: '600', flexDirection: 'row', marginLeft: 8 }}>Getafe Vs Valencia - La liga</Text>
              <Text style={{ fontSize: 10, fontWeight: '400', flexDirection: 'row', marginLeft: 8, marginTop: 4, color: 'gray' }}>
                Bein 1
              </Text>
            </View>

            <View>
              <Image source={require('./../../assets/images/mati5.jpg')} style={{ width: 200, height: 100, borderRadius: 20 }} />
              <Text style={{ fontSize: 12, fontWeight: '600', flexDirection: 'row' }}>MU VS Man City - EPL</Text>
              <Text style={{ fontSize: 10, fontWeight: '400', flexDirection: 'row', marginTop: 4, color: 'gray' }}>
                Bein 1
              </Text>
            </View>

            <View>
              <Image source={require('./../../assets/images/mati6.jpg')} style={{ width: 200, height: 100, borderRadius: 20 }} />
              <Text style={{ fontSize: 12, fontWeight: '600', flexDirection: 'row' }}>MU VS Arsenal - EPL</Text>
              <Text style={{ fontSize: 10, fontWeight: '400', flexDirection: 'row', marginTop: 4, color: 'gray' }}>
                Bein 1
              </Text>
            </View>
          </View>
        </ScrollView>

        {/* AKHIR DARI GAMBAR GESER 2 */}

        {/* AWAL DARI GAMBRR GESER 3 */}

        <View style={{ marginTop: 24, marginBottom: 10, flexDirection: 'row', }}>
          <Text style={{ fontSize: 16, fontWeight: '600' }}>Favorit Selamanya ! 🫶</Text>
          <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center', marginLeft: 'auto', borderRadius: 28, borderWidth: 1, borderColor: 'gray', padding: 6 }}>
            <MoveRight size={16} />
          </TouchableOpacity>
        </View>

        <ScrollView horizontal
          showsHorizontalScrollIndicator={false}>
          <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 20 }}>

            <View>
              <Image source={require('./../../assets/images/mati4.jpg')} style={{ width: 155, height: 160, borderRadius: 20 }} />
              <Text style={{ fontSize: 12, fontWeight: '600', flexDirection: 'row', marginLeft: 8 }}>Getafe Vs Valencia - La liga</Text>
              <Text style={{ fontSize: 10, fontWeight: '400', flexDirection: 'row', marginLeft: 8, marginTop: 4, color: 'gray' }}>
                Bein 1
              </Text>
            </View>

            <View>
              <Image source={require('./../../assets/images/mati5.jpg')} style={{ width: 155, height: 160, borderRadius: 20 }} />
              <Text style={{ fontSize: 12, fontWeight: '600', flexDirection: 'row' }}>MU VS Man City - EPL</Text>
              <Text style={{ fontSize: 10, fontWeight: '400', flexDirection: 'row', marginTop: 4, color: 'gray' }}>
                Bein 1
              </Text>
            </View>

            <View>
              <Image source={require('./../../assets/images/mati6.jpg')} style={{ width: 155, height: 160, borderRadius: 20 }} />
              <Text style={{ fontSize: 12, fontWeight: '600', flexDirection: 'row' }}>MU VS Arsenal - EPL</Text>
              <Text style={{ fontSize: 10, fontWeight: '400', flexDirection: 'row', marginTop: 4, color: 'gray' }}>
                Bein 1
              </Text>
            </View>
          </View>
        </ScrollView>

        {/* AKHIR DARI GAMBRR GESER 3 */}

        {/* AWAL DARI GAMBAR GESER 4 */}

        <View style={{ marginTop: 24, marginBottom: 10, flexDirection: 'row', }}>
          <Text style={{ fontSize: 16, fontWeight: '600' }}>Upcoming On Vidio ! </Text>
        </View>

        <ScrollView horizontal
          showsHorizontalScrollIndicator={false}>
          <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 20, marginTop: 20 }}>

            <View>
              <Image source={require('./../../assets/images/mati4.jpg')} style={{ width: 200, height: 100, borderRadius: 20 }} />
            </View>

            <View>
              <Image source={require('./../../assets/images/mati5.jpg')} style={{ width: 200, height: 100, borderRadius: 20 }} />
            </View>

            <View>
              <Image source={require('./../../assets/images/mati6.jpg')} style={{ width: 200, height: 100, borderRadius: 20 }} />
            </View>
          </View>
        </ScrollView>


        {/* AKHIR DARI GAMBAR GESER 4 */}

        {/* COMMENT SECTION */}
        <View style={{ marginTop: 24, flexDirection: 'row', }}>
          <Text style={{ fontSize: 16, fontWeight: '600' }}>Most Commented Vidio</Text>
        </View>

        {/* MOST COMMENTED */}

        <View style={{ marginTop: 20 }}>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
          >
            {/* CARD */}
            <View
              style={{
                width: 300,
                backgroundColor: '#eaeaea',
                borderRadius: 16,
                padding: 16,
                marginRight: 16,
              }}
            >
              {/* HEADER VIDEO */}
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: 16,
                }}
              >
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                  <Image
                    source={require('./../../assets/images/mati5.jpg')}
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 8,
                    }}
                  />

                  <View>
                    <Text style={{ fontWeight: '700', fontSize: 14 }}>
                      Look Back
                    </Text>
                    <Text style={{ fontSize: 12, color: '#666' }}>
                      Tatsuki Fujimotor
                    </Text>
                  </View>
                </View>

                <Text style={{ fontSize: 18 }}>⋮</Text>
              </View>

              {/* COMMENT BOX */}
              <View
                style={{
                  backgroundColor: '#f5f5f5',
                  borderRadius: 14,
                  padding: 14,
                }}
              >
                <Text
                  style={{
                    fontSize: 13,
                    fontWeight: '600',
                    marginBottom: 10,
                    color: '#555',
                  }}
                >
                  Comments <Text style={{ fontWeight: '400' }}>9.6k</Text>
                </Text>

                <View style={{ flexDirection: 'row', gap: 10 }}>
                  {/* AVATAR */}
                  <View
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 18,
                      backgroundColor: '#FF53Ce',
                      justifyContent: 'center',
                      alignItems: 'center',
                    }}
                  >
                    <Text style={{ color: '#fff', fontWeight: '700' }}>KNTL</Text>
                  </View>

                  {/* COMMENT TEXT */}
                  <Text
                    style={{
                      flex: 1,
                      fontSize: 13,
                      color: '#333',
                    }}
                  >
                    NOOO KYOMOTOOOOOO TIDDDAAKKKK 😭😭😭
                  </Text>
                </View>
              </View>
            </View>

            <View
              style={{
                width: 320,
                backgroundColor: '#eaeaea',
                borderRadius: 16,
                padding: 16,
                marginRight: 16,
              }}
            >
              {/* HEADER VIDEO */}
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: 16,
                }}
              >
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                  <Image
                    source={require('./../../assets/images/mati4.jpg')}
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 8,
                    }}
                  />

                  <View>
                    <Text style={{ fontWeight: '700', fontSize: 14 }}>
                      Chainsaw Man
                    </Text>
                    <Text style={{ fontSize: 12, color: '#666' }}>
                      Tatsuki Fujimotor
                    </Text>
                  </View>
                </View>

                <Text style={{ fontSize: 18 }}>⋮</Text>
              </View>

              {/* COMMENT BOX */}
              <View
                style={{
                  backgroundColor: '#f5f5f5',
                  borderRadius: 14,
                  padding: 14,
                }}
              >
                <Text
                  style={{
                    fontSize: 13,
                    fontWeight: '600',
                    marginBottom: 10,
                    color: '#555',
                  }}
                >
                  Comments <Text style={{ fontWeight: '400' }}>9.6k</Text>
                </Text>

                <View style={{ flexDirection: 'row', gap: 10 }}>
                  {/* AVATAR */}
                  <View
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 18,
                      backgroundColor: '#7b5cff',
                      justifyContent: 'center',
                      alignItems: 'center',
                    }}
                  >
                    <Text style={{ color: '#fff', fontWeight: '700' }}>BS</Text>
                  </View>

                  {/* COMMENT TEXT */}
                  <Text
                    style={{
                      flex: 1,
                      fontSize: 13,
                      color: '#333',
                    }}
                  >
                    Chainsaw Man Movie akhirnya keluar di Vidio ! akhirnya ku bisa lihat my bini ❤️
                  </Text>
                </View>
              </View>
            </View>

          </ScrollView>
        </View>
        {/* AKHIR COMMENT SECTION */}

        <View style={{ marginTop: 24, flexDirection: 'row', }}>
          <Text style={{ fontSize: 16, fontWeight: '600' }}>Explore</Text>
        </View>

        {/* EXPLORE */}
        <View style={{ marginTop: 32 }}>

          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}
          >
            {/* NEW RELEASES */}
            <View
              style={{
                width: '30%',
                height: 120,
                backgroundColor: '#eaeaea',
                borderRadius: 20,
                padding: 16,
                justifyContent: 'space-between',
              }}
            >
              <Film size={28} />
              <Text style={{ fontSize: 14, fontWeight: '600' }}>
                New{'\n'}releases
              </Text>
            </View>

            {/* CHARTS */}
            <View
              style={{
                width: '30%',
                height: 120,
                backgroundColor: '#eaeaea',
                borderRadius: 20,
                padding: 16,
                justifyContent: 'space-between',
              }}
            >
              <BarChart2 size={28} />
              <Text style={{ fontSize: 14, fontWeight: '600' }}>
                Charts
              </Text>
            </View>

            {/* MOODS & GENRES */}
            <View
              style={{
                width: '30%',
                height: 120,
                backgroundColor: '#eaeaea',
                borderRadius: 20,
                padding: 16,
                justifyContent: 'space-between',
              }}
            >
              <Smile size={28} />
              <Text style={{ fontSize: 14, fontWeight: '600' }}>
                Moods &{'\n'}genres
              </Text>
            </View>
          </View>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}