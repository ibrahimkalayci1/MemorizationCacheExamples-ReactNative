import React, { useState, useMemo,useCallback } from 'react';
import { Text, StyleSheet, View } from 'react-native';
import CustomButton from '../components/ui/buttonA';
import { Colors } from '../theme/colors';
import CustomText from '../components/ui/countA';
import CountA from '../components/ui/countA';
import CountB from '../components/ui/countB';
import Total from '../components/ui/total';
import ButtonA from '../components/ui/buttonA';
import ButtonB from '../components/ui/buttonB';
import TotalButton from '../components/ui/totalButton';
import Button2 from '../components/ui/button2';

const MemorizationExample: React.FC = () => {
  //! memo-usememo-useCallback --önbelleğe alma işlemleri
  //! memo componentlerde bir değişiklik olmadıgı sürece cache alır
  //! usememo -- hesaplamalar-constant
  //! tekrar çağrılan fonksiyonlar-fonksiyon

  const [a, setA] = useState(0);
  const [b, setB] = useState(0);
  const [result, setResult] = useState(0);
   const [totalresult, setTotal] = useState(0);

   // console.log('Component', 'Example');
  const increaseA = useCallback(() => {
    setA(a+1)
  } ,[a]) 
  const increaseB = useCallback(() => {
    setB(b + 1);
  },[b] )  

  const calculation = () => {
    return a + b;
  }  

   const handleTotal = useCallback(() => {
    setTotal(a + b);
  },[totalresult] ) 

  const handleResult = useCallback(() => {
    setResult(a * b);
  }, [result])

  const total = useMemo(() => calculation(), [a,b]);
  return (
    <View style={styles.container}>
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <CountA value={a} title="A" />
        <CountB value={b} title="B" />
        <Total value={total} title="Toplam" />
        <Total value={result} title="Çarpma" />
        <Total value={totalresult} title="Toplam 2" />
      </View>
      <View style={{ flex: 1 }}>
        <ButtonA
          title=" A Arttır"
          color={Colors.GREEN}
          onPress={increaseA}
        />
        <ButtonB
          title="B Arttır"
          color={Colors.RED}
          onPress={ increaseB}
        />
        <Button2
          title="Topla"
          color={Colors.DARKBLUE}
          onPress={ handleTotal}
        />
        <Button2
          title="Çarp"
          color={Colors.DARKBLUE}
          onPress={ handleResult}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.WHITE,
  },
});

export default MemorizationExample;
