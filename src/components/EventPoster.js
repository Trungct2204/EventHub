import { Image, StyleSheet } from 'react-native';
const posters = {1: require('../../assets/figma/img_card1.png'), 2: require('../../assets/figma/img_card2.png'), 3: require('../../assets/figma/img_card3.png')};
const concert = require('../../assets/figma/img_music_concert.png');
export default function EventPoster({event, style, detail=false}) {
 return <Image accessibilityLabel={event?.title || 'Event'} source={detail && event?.category === 'Music' ? concert : (posters[event?.id] || require('../../assets/figma/img_card4.png'))} resizeMode="cover" style={[s.poster,style]} />;
}
const s=StyleSheet.create({poster:{width:'100%',minHeight:56,borderRadius:12,backgroundColor:'#edf0ff'}});
