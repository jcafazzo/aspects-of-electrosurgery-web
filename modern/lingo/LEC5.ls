-- ===== member 58 [script] name='' spec=0003
on slider
  global vPos
  put sprite 21 into spriteNum
  puppetSprite spriteNum, TRUE
  put the rect of sprite 20 into limitRect
  put the top of limitRect  into topLimit
  put the bottom of limitRect  into bottomLimit
  repeat while the mouseDown
    put the mouseV into vPos
    put max(topLimit,vPos) into vPos
    put min(bottomLimit,vPos) into vPos
    put vPos into field "vPos"
    set the locV of sprite spriteNum = vPos
    convert
    updateStage
  end repeat
  put float(vPos- topLimit)/float(bottomLimit - topLimit) into percent
  return percent
end

on convert
  global vPos
  if field "vPos" > 210  then
    put "0.0" into field "data"
    set the visible of sprite 6 to false 
    updatestage
  end if
  
  if field "vPos" > 201  then
    put "0.0" into field "data"
    set the visible of sprite 6 to false 
    updatestage
  end if
  
  if field "vPos" < 200  then
    put "1.5" into field "data"
    set the visible of sprite 6 to True 
    updatestage
  end if
  
  
  if field "vPos" < 195  then
    put "2.5" into field "data"
  end if
  
  if field "vPos" < 190 then
    put "3.0" into field "data"
  end if
  
  if field "vPos" < 185  then
    put "3.5" into field "data"
  end if
  
  if field "vPos" < 180  then
    put "4.5" into field "data"
  end if
  
  if field "vPos" < 175  then
    put "5.0" into field "data"
  end if
  
  if field "vPos" < 170  then
    put "6.0" into field "data"
  end if
  
  if field "vPos" < 160  then
    put "7.5" into field "data"
  end if
  
  if field "vPos" < 155  then
    put "8.0" into field "data"
  end if
  
  if field "vPos" < 150  then
    put "9.0" into field "data"
  end if
  
  if field "vPos" < 140  then
    put "9.9" into field "data"
  end if
  updatestage
end

on meter
  if field "data" = "0.0" then
    set the picture of cast "Meter" to the picture of cast "Meter1"
    puppetTempo 7
    set the volume of sound 1 to 0
    updatestage
  end if
  
  
  if field "data" =  "1.0" then
    set the picture of cast "Meter" to the picture of cast "Meter1.5"
    puppetTempo 7
    set the volume of sound 1 to 130
    updatestage
  end if
  
  if field "data" = "1.5" then
    set the picture of cast "Meter" to the picture of cast "Meter1.5"
    puppetTempo 10
    set the volume of sound 1 to 140
    updatestage
  end if
  
  if field "data" = "2.5" then
    set the picture of cast "Meter" to the picture of cast "Meter2"
    puppetTempo 13
    set the volume of sound 1 to 180
    updatestage
  end if
  
  if field "data" = "3.0" then
    set the picture of cast "Meter" to the picture of cast "Meter2"
    puppetTempo 13
    set the volume of sound 1 to 215
    updatestage
  end if
  
  if field "data" = "3.5" then
    set the picture of cast "Meter" to the picture of cast "Meter2"
    puppetTempo 14
    set the volume of sound 1 to 220
    updatestage
  end if
  
  if field "data" = "4.5" then
    set the picture of cast "Meter" to the picture of cast "Meter2"
    puppetTempo 15
    set the volume of sound 1 to 225
    updatestage
  end if
  
  if field "data" = "5.0" then
    set the picture of cast "Meter" to the picture of cast "Meter3"
    puppetTempo 15
    set the volume of sound 1 to 230
    updatestage
  end if
  
  if field "data" = "6.0" then
    set the picture of cast "Meter" to the picture of cast "Meter3"
    puppetTempo 18
    set the volume of sound 1 to 235
    updatestage
  end if
  
  if field "data" = "7.5" then
    set the picture of cast "Meter" to the picture of cast "Meter4"
    puppetTempo 20
    set the volume of sound 1 to 240
    updatestage
  end if
  
  if field "data" = "8.0" then
    set the picture of cast "Meter" to the picture of cast "Meter6"
    puppetTempo 23
    set the volume of sound 1 to 240
    updatestage
  end if
  
  if field "data" = "9.0" then
    set the picture of cast "Meter" to the picture of cast "Meter6"
    puppetTempo 25
    set the volume of sound 1 to 240
    updatestage
  end if
  
  if field "data" = "9.9" then
    set the picture of cast "Meter" to the picture of cast "Meter5"
    puppetTempo 30
    set the volume of sound 1 to 255
    updatestage
  end if
end

-- ===== member 59 [script] name='' spec=0003
on startMovie
  
  repeat with i = 21 to 21
    set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"]
  end repeat
  
  repeat with i = 13 to 15
    set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"]
  end repeat
  
  repeat with i = 45 to 48
    set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"]
  end repeat
  
  
  set the soundLevel to 5
  set the volume of sound 1 to 255
  set the volume of sound 2 to 0
  set the visible of sprite 6 to false
  put "0.0" into field "data"
  put "0.0" into field "data2"
  set the picture of cast "Meter" to the picture of cast "Meter1"
  updatestage
end startmovie

----------------------------------------------------------------

on endSetUpSprites spriteList
  repeat with n = 1 to count (spriteList)
    set thisSprite = getAt(spriteList,n)
    puppetSprite thisSprite, false
  end repeat
end endSetUpSprites spriteList

----------------------------------------------------------------

on highlight
  if rollOver (48) then
    put the castnum of sprite 48 into variable
    set variable = member 6
    repeat while rollOver (48)
      set the castnum of sprite 48 to variable
      if the mouseDown then
        puppetSound "CLICK.wav"
        updateStage
        repeat while the stillDown
          nothing
        end repeat
        puppet
        go "next"
        abort
      end if
      updatestage 
    end repeat
    set variable = member 5
    set the castnum of sprite 48 to variable
    updatestage
  else
    nothing
  end if
  
  if rollOver (47) then
    put the castnum of sprite 47 into variable
    set variable = member 4
    repeat while rollOver (47)
      set the castnum of sprite 47 to variable
      if the mouseDown then
        puppetSound "CLICK.wav"
        updateStage
        repeat while the stillDown
          nothing
        end repeat
        puppet
        go  "menu"
        abort
      end if
      updatestage 
    end repeat
    set variable = member 3
    set the castnum of sprite 47 to variable
    updatestage
  else
    nothing
  end if
  
  
  if rollOver (46) then
    put the castnum of sprite 46 into variable
    set variable = member 2
    repeat while rollOver (46)
      set the castnum of sprite 46 to variable
      if the mouseDown then
        puppetSound "CLICK.wav"
        updateStage
        repeat while the stillDown
          nothing
        end repeat
        puppet
        go "last"
        abort
      end if
      updatestage 
    end repeat
    set variable = member 1
    set the castnum of sprite 46 to variable
    updatestage
  else
    nothing
  end if
end highlight

----------------------------------------------------------------

on puppet
  repeat with i = 1 to 48 
    set the puppet of sprite (i) to false
    updatestage
  end repeat
end puppet

----------------------------------------------------------------

on setUpSprites spriteList
  repeat with n = 1 to count (spriteList)
    set thisSprite = getAt(spriteList,n)
    puppetSprite thisSprite, true
  end repeat
end

----------------------------------------------------------------
on texthighlight
  
  if rollOver (45) then
    repeat while rollOver (45)
      set the cursor of sprite (45) to [the number of member "pointer", the number of member "pointer mask"] 
      if the mouseDown then
        puppet
        put "C7" into field "gGlossaryframe"
        put "lec5" into field "gReturnMovie"
        put "termsback" into field "gReturnFrame"
        go to "terms"
        abort
      end if
    end repeat
  end if
  ----------------------------------------------------------------
  
on VR
  repeat with t = 20 to 20
    if rollOver (t) then
      put the castnum of sprite 23 into variable
      set variable = member 35
      repeat while rollOver (t)
        set the cursor of sprite (t) to [the number of member "pointer", the number of member "pointer mask"]
        if the mousedown then 
          put slider() into percent
          slider
          repeat while the stilldown
            nothing
          end repeat
          put field "data" into field "data2"
          meter
          updatestage
        end if
        set the castnum of sprite 23 to variable
        updatestage 
      end repeat
      set variable = member 34
      set the castnum of sprite 23 to variable
      updatestage
    else
      nothing
    end if
  end repeat
end






on animationRoll spriteList,FirstList,SecondList
  repeat with SpriteSwitch = 1 to count(spriteList)
    set thisSprite = getAt(spriteList,SpriteSwitch)
    if rollOver(thisSprite) then
      set the member of sprite thisSprite = getAt(FirstList,SpriteSwitch)
    else
      set the member of sprite thisSprite = getAt(SecondList,SpriteSwitch)
    end if
  end repeat
end

-- ===== member 60 [script] name='' spec=0001
on mouseDown
  puppetSprite 13,TRUE
  set the castNum of sprite 13 to 12
  puppetSound  "CLICK.wav"
  updateStage
  repeat while the stillDown
    nothing
  end repeat
end

on mouseUp
  set the castNum of sprite 13 to 11
  puppet
  puppetSound 0
  updatestage
  go "next"
end

-- ===== member 61 [script] name='' spec=0001
on exitFrame
  go to frame 28 of movie "lecb"
end

-- ===== member 62 [script] name='' spec=0001
on mouseDown
  puppetSprite 14,TRUE
  set the castNum of sprite 14 to 10
  puppetSound  "CLICK.wav"
  updateStage
  repeat while the stillDown
    nothing
  end repeat
end

on mouseUp
  set the castNum of sprite 14 to 9
  puppet
  puppetSound 0
  updatestage
  go "menu"
end

-- ===== member 63 [script] name='' spec=0001
on mouseDown
  puppetSprite 15,TRUE
  set the castNum of sprite 15 to 7
  puppetSound  "CLICK.wav"
  updateStage
  repeat while the stillDown
    nothing
  end repeat
end

on mouseUp
  set the castNum of sprite 15 to 8
  puppet
  puppetSound 0
  updatestage
  go "last"
end

-- ===== member 64 [script] name='' spec=0001
on exitFrame
  go to frame 37
end

-- ===== member 65 [script] name='' spec=0001
on exitFrame
  if the machineType = 256 then
    go to frame 105 of movie "menu"
  else
    go to frame 105 of movie "macmenu"
  end if
end if
end

-- ===== member 66 [script] name='' spec=0001
on exitframe
  global gGlossaryframe, gReturnMovie, gReturnFrame
  set gReturnMovie = field "gReturnMovie"
  set gReturnFrame = field "gReturnFrame"
  set gGlossaryframe = field "gGlossaryframe"
  go to frame 1 of movie "terms"
end

-- ===== member 67 [script] name='' spec=0001
on exitFrame
  go to frame 4 of movie "lec4"
end

-- ===== member 68 [script] name='' spec=0001
on exitFrame
  texthighlight
  highlight
  updatestage
  go the frame
end

-- ===== member 69 [script] name='' spec=0001
on exitFrame
  go to frame 5
end

-- ===== member 70 [script] name='' spec=0001
on exitFrame
  go "next"
end

-- ===== member 71 [script] name='' spec=0001
on exitFrame
  set the volume of sound 1 to 0
  set the visible of sprite 6 to false
  put "0.0" into field "data"
  put "0.0" into field "data2"
  set the picture of cast "Meter" to the picture of cast "Meter1"
  updatestage
end

-- ===== member 72 [script] name='' spec=0001
on exitFrame
  setUpSprites [46,47,48]
  animationRoll [46,47,48],[2,4,6],[1,3,5]
  VR
  go frame 6
end

-- ===== member 79 [script] name='' spec=0001
on exitFrame
  setUpSprites [46,47,48]
  animationRoll [46,47,48],[2,4,6],[1,3,5]
  vr
end

-- ===== member 80 [script] name='' spec=0001
on mouseDown
  endsetUpSprites [46,47,48]
  puppetSound  "CLICK.wav"
  updateStage
  repeat while the stillDown
    nothing
  end repeat
end

on mouseUp
  puppet
  puppetSound 0
  updatestage
  go "last"
end

-- ===== member 81 [script] name='' spec=0001
on mouseDown
  endsetUpSprites [46,47,48]
  puppetSound  "CLICK.wav"
  updateStage
  repeat while the stillDown
    nothing
  end repeat
end

on mouseUp
  puppet
  puppetSound 0
  updatestage
  go "menu"
end

-- ===== member 82 [script] name='' spec=0001
on mouseDown
  endsetUpSprites [46,47,48]
  puppetSound  "CLICK.wav"
  updateStage
  repeat while the stillDown
    nothing
  end repeat
end

on mouseUp
  puppet
  puppetSound 0
  updatestage
  go "next"
end

-- ===== member 83 [script] name='' spec=0001
on mouseDown
  endsetUpSprites [46,47,48]
  repeat while the stillDown
    nothing
  end repeat
  put "C7" into field "gGlossaryframe"
  put "lec5" into field "gReturnMovie"
  put "termsback" into field "gReturnFrame"
end

on mouseUp
  puppet
  go "terms"
end

