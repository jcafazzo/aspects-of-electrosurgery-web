-- ===== member 43 [script] name='' spec=0003
on startMovie
  repeat with i = 12 to 15
    set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"]
  end repeat
  
  repeat with i = 44 to 48
    set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"]
  end repeat
  
  set the soundLevel to 5
  set the volume of sound 1 to 255
  set the volume of sound 2 to 0
end startmovie

----------------------------------------------------------------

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
  
  if rollOver (44) then
    repeat while rollOver (44)
      set the cursor of sprite (44) to [the number of member "pointer", the number of member "pointer mask"] 
      if the mouseDown then
        puppet
        put "F1" into field "gGlossaryframe"
        put "lec40" into field "gReturnMovie"
        put "termsback" into field "gReturnFrame"
        go to "terms"
        abort
      end if
    end repeat
  end if
  
  if rollOver (45) then
    repeat while rollOver (45)
      set the cursor of sprite (45) to [the number of member "pointer", the number of member "pointer mask"] 
      if the mouseDown then
        puppet
        put "V1" into field "gGlossaryframe"
        put "lec40" into field "gReturnMovie"
        put "termsback" into field "gReturnFrame"
        go to "terms"
        abort
      end if
    end repeat
  end if
end

----------------------------------------------------------------

-- ===== member 44 [script] name='' spec=0001
on exitFrame 
  put "Rate:"&&(the movieRate of sprite 9) into line 1 of text
  put "Time:"&&(the movieTime of sprite 9) into line 2 of text
  put "Volume:"&&(the volume of sprite 9) into line 3 of text
  put text into member "vcrdata"
  put the movieTime of sprite 9 into field "Time"
  arrow
  intersects2
  highlight
  go to the frame
  puppetSprite 1, False
  updateStage
end

-- ===== member 45 [script] name='' spec=0001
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

-- ===== member 46 [script] name='' spec=0001
on exitFrame
  go to frame 12 
end

-- ===== member 47 [script] name='' spec=0001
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

-- ===== member 48 [script] name='' spec=0001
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

-- ===== member 49 [script] name='' spec=0001
on exitFrame
  if the machineType = 256 then
    go to frame 105 of movie "menu"
  else
    go to frame 105 of movie "macmenu"
  end if
end if
end

-- ===== member 50 [script] name='' spec=0001
on exitframe
  global gGlossaryframe, gReturnMovie, gReturnFrame
  set gReturnMovie = field "gReturnMovie"
  set gReturnFrame = field "gReturnFrame"
  set gGlossaryframe = field "gGlossaryframe"
  go to frame 1 of movie "terms"
end

-- ===== member 51 [script] name='' spec=0001
on exitFrame
  setUpSprites [46,47,48]
  animationRoll [46,47,48],[2,4,6],[1,3,5]
  updatestage
end

-- ===== member 52 [script] name='' spec=0001
on exitFrame
  puppetsound 0
  updatestage
end

-- ===== member 53 [script] name='' spec=0001
on mousedown
  puppetsound "CIRC_OFF.WAV"
  updatestage
  endsetUpSprites [18]
  puppet
  puppetsound 0
  updatestage
  go to frame 5
end

-- ===== member 54 [script] name='' spec=0001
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

-- ===== member 55 [script] name='' spec=0001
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

-- ===== member 56 [script] name='' spec=0001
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

-- ===== member 57 [script] name='' spec=0001
on mouseDown
  endsetUpSprites [46,47,48]
  put "F1" into field "gGlossaryframe"
  put "lec40" into field "gReturnMovie"
  put "termsback" into field "gReturnFrame"
  repeat while the stillDown
    nothing
  end repeat
end

on mouseUp
  puppet
  puppetSound 0
  updatestage
  go "terms"
end

-- ===== member 58 [script] name='' spec=0001
on mouseDown
  endsetUpSprites [46,47,48]
  put "V1" into field "gGlossaryframe"
  put "lec40" into field "gReturnMovie"
  put "termsback" into field "gReturnFrame"
  repeat while the stillDown
    nothing
  end repeat
end

on mouseUp
  puppet
  puppetSound 0
  updatestage
  go "terms"
end

-- ===== member 59 [script] name='' spec=0001
on exitFrame
  go to frame 1 of movie "lec35"
end

-- ===== member 60 [script] name='' spec=0001
on mouseDown
  endsetUpSprites [46,47,48]
  put "C7" into field "gGlossaryframe"
  put "lec22" into field "gReturnMovie"
  put "termsback" into field "gReturnFrame"
  repeat while the stillDown
    nothing
  end repeat
end

on mouseUp
  puppet
  puppetSound 0
  updatestage
  go "terms"
end

-- ===== member 61 [script] name='' spec=0001
on exitFrame
  setUpSprites [46,47,48]
  animationRoll [46,47,48],[2,4,6],[1,3,5]
  updatestage
  go to frame 13
end

-- ===== member 62 [script] name='' spec=0001
on exitFrame
  global gcurrentfre
  if gcurrentfre = 1 then
    set gcurrentfre = 2
    put gcurrentfre into field "gcurrentfre"
  else
    if gcurrentfre = 2 then
      set gcurrentfre = 2
      put gcurrentfre into field "gcurrentfre"
    end if
  end if
  put gcurrentfre into member "gcurrentfre"
  go to frame 1 of movie "lec41"
end

-- ===== member 63 [script] name='' spec=0001
on exitFrame
  abort
end

-- ===== member 64 [script] name='' spec=0001
on exitFrame
  puppetTempo 5
  
end

-- ===== member 65 [script] name='' spec=0001
on exitFrame
  go to frame 1 of movie "lec39"
end

-- ===== member 66 [script] name='' spec=0001
on exitFrame
  setUpSprites [46,47,48]
  repeat with i = 46 to 48
    set the visible of sprite (i) to true
  end repeat
  updatestage
end

-- ===== member 67 [script] name='' spec=0001
on exitFrame
  set the constraint of sprite 12 to 11
  global freq
  set freq= ((347-the locV of sprite 12)*20000/73)
  put freq into field "frequency"
  if field "frequency" < 10000 then
    go to frame 13
  end if
  highlight
  texthighlight
  updatestage
  go the frame
end

-- ===== member 68 [script] name='' spec=0001
on exitFrame
  setUpSprites [46,47,48]
  animationRoll [46,47,48],[975,977,979],[974,976,978]
  updatestage
end

on idle
  global freq
  set the constraint of sprite 11 to 10
  set freq= ((347-the locV of sprite 11)*20000/73)
  put freq into member 157
  if freq<10000 then 
    go to frame 15
  else
    go to frame 12
  end if
end

-- ===== member 69 [script] name='' spec=0001
on exitFrame
  setUpSprites [46,47,48]
  animationRoll [46,47,48],[2,4,6],[1,3,5]
  updatestage
  set the constraint of sprite 12 to 11
  global freq
  set freq= ((347-the locV of sprite 12)*20000/73)
  put freq into field "frequency"
  if field "frequency" > 10000 then
    go to frame 12
  end if
  continue
end

-- ===== member 70 [script] name='' spec=0001
on exitFrame
  setUpSprites [46,47,48]
  animationRoll [46,47,48],[2,4,6],[1,3,5]
  updatestage
  set the constraint of sprite 12 to 11
  global freq
  set freq= ((347-the locV of sprite 12)*20000/73)
  put freq into field "frequency"
  if field "frequency" > 10000 then
    go to frame 12
  end if
  go to frame 13
end

