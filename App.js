// import { View,Text,} from "react-native";
// import { SafeAreaView } from "react-native-safe-area-content";
// import { Color } from "react-native/types_generated/Libraries/Animated/AnimatedExports";
// import Person1 from "./assets/Person1"

// const App=()=>{
//   return(
//     // <SafeAreaView>
//     //   <text style={MyStyles.Mytext}>Pavani Sri</text>
//     //   <Image/>
//     // </SafeAreaView>
//     MyData=(
//       {
//         Img:"Person1",
//       Name:"Pavani",
//       Msg:"Hello Pavani"
//       },
//       {
//         Img:"Person1",
//       Name:"",
//       Msg:"Hello Pavani"
//       },
//       {
//         Img:"Person1",
//       Name:"Pavani",
//       Msg:"Hello Pavani"
//       },
//       {
//         Img:"Person1",
//       Name:"Pavani",
//       Msg:"Hello Pavani"
//       },
//       {
//         Img:"Person1",
//       Name:"Pavani",
//       Msg:"Hello Pavani"
//       },
//       {
//         Img:"Person1",
//       Name:"Pavani",
//       Msg:"Hello Pavani"
//       }

//     )
      
    
//     <FlagList
//     data ={MyData}
//     renderItem={({item})=(
//       <View style={MyStyles.parent}>
//         <View style={MyStyles.Image_View}></View>

//       </View>
//     )}
//     >

//     </FlagList>
//   )
// }


// export default App;

// const MyStyles =StyleSheet.create({
//   Mytext:{
//     Color:"Blue",
//     fontsize:32,
//     fontweight:12
//   }
// })

import { View, Text, Image, FlatList, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import Person1 from "./assets/Person1.jpg";

const MyData = [
  {
    id: "1",
    Img: Person1,
    Name: "Pavani",
    Msg: "Hello Pavani",
  },
  {
    id: "2",
    Img: Person1,
    Name: "Sri",
    Msg: "How are you?",
  },
  {
    id: "3",
    Img: Person1,
    Name: "Ammu",
    Msg: "Call me when free",
  },
  {
    id: "4",
    Img: Person1,
    Name: "Friend",
    Msg: "See you tomorrow",
  },
];

const App = () => {
  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={MyData}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.chatRow}>
            <Image source={item.Img} style={styles.profileImg} />
            <View style={styles.textContainer}>
              <Text style={styles.name}>{item.Name}</Text>
              <Text style={styles.msg}>{item.Msg}</Text>
            </View>
          </View>
        )}
      />
    </SafeAreaView>
  );
};

export default App;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },

  chatRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: "#ccc",
  },

  profileImg: {
    width: 55,
    height: 55,
    borderRadius: 27.5, 
  },

  name: {
    fontSize: 16,
    fontWeight: "600",
    color: "#000",
  },

  msg: {
    fontSize: 14,
    color: "gray",
    marginTop: 3,
  },
});
