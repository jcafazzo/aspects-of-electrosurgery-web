-- ===== member 38 [script] name='' spec=0003
on startMovie
  set the soundLevel to 5
  set the volume of sound 1 to 255
  set the volume of sound 2 to 0
  
  
  repeat with i = 14 to 16
    set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"] 
  end repeat
  
  repeat with i = 23 to 24
    set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"] 
  end repeat
  
  repeat with i = 46 to 48
    set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"] 
  end repeat
end startMovie


-------------------------------------------------------------------------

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

-------------------------------------------------------------------------

on puppet
  repeat with i = 1 to 48
    puppetsprite (i) , false
    updatestage
  end repeat
end puppet

-------------------------------------------------------------------------

on setUpSprites spriteList
  repeat with n = 1 to count (spriteList)
    set thisSprite = getAt(spriteList,n)
    puppetSprite thisSprite, true
  end repeat
end

---------------------------------------------------------------------------------

on endSetUpSprites spriteList
  repeat with n = 1 to count (spriteList)
    set thisSprite = getAt(spriteList,n)
    puppetSprite thisSprite, false
  end repeat
end

---------------------------------------------------------------------------------

-- ===== member 39 [script] name='' spec=0001
on exitframe
  if the machineType = 256 then
    go to frame 125 of movie "menu"
  else
    go to frame 125 of movie "macmenu"
  end if
end

-- ===== member 40 [script] name='' spec=0001
on exitframe
  global gGlossaryframe, gReturnMovie, gReturnFrame
  set gReturnMovie = field "gReturnMovie"
  set gReturnFrame = field "gReturnFrame"
  set gGlossaryframe = field "gGlossaryframe"
  go to frame 1 of movie "terms"
end

-- ===== member 41 [script] name='' spec=0001
on exitFrame
  highlight
  texthighlight
  updatestage
  go the frame
end

-- ===== member 42 [script] name='' spec=0001
on mouseDown
  puppetSprite 15,TRUE
  set the castNum of sprite 15 to 2
  puppetSound  "CLICK.wav"
  updateStage
  repeat while the stillDown
    nothing
  end repeat
end

on mouseUp
  set the castNum of sprite 15 to 1
  puppet
  puppetSound 0
  updatestage
  go  "last"
end

-- ===== member 43 [script] name='' spec=0001
on mouseDown
  puppetSprite 16,TRUE
  set the castNum of sprite 16 to 4
  puppetSound  "CLICK.wav"
  updateStage
  repeat while the stillDown
    nothing
  end repeat
end

on mouseUp
  set the castNum of sprite 16 to 3
  puppet
  puppetSound 0
  updatestage
  go "menu"
end

-- ===== member 44 [script] name='' spec=0001
on mouseDown
  puppetSprite 14,TRUE
  set the castNum of sprite 14 to 6
  puppetSound  "CLICK.wav"
  updateStage
  repeat while the stillDown
    nothing
  end repeat
end

on mouseUp
  set the castNum of sprite 14 to 5
  puppet
  puppetSound 0
  updatestage
  go  "next"
end

-- ===== member 45 [script] name='' spec=0001
on exitFrame
  go to frame 41
end

-- ===== member 46 [script] name='' spec=0001
on exitFrame
  go to frame 1 of movie "clin30"
end

-- ===== member 47 [script] name='' spec=0001
on exitFrame
  go to frame 1 of movie "clin28"
end

-- ===== member 51 [script] name='' spec=0001
on exitFrame
  if soundbusy (1) then
    go to frame 26 
  else
    go to frame 34
  end if
end if
end

-- ===== member 52 [script] name='' spec=0001
on exitFrame
  setUpSprites [46,47,48]
  animationRoll [46,47,48],[8,10,12],[7,9,11]
  updatestage
end

-- ===== member 53 [script] name='' spec=0001
on exitFrame
  setUpSprites [46,47,48]
  animationRoll [46,47,48],[8,10,12],[7,9,11]
  updatestage
  go to frame 34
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
  go  "last"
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
  go  "menu"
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
  go  "next"
end

-- ===== member 57 [script] name='' spec=0001
on mouseDown
  endsetUpSprites [46,47,48]
  updateStage
  repeat while the stillDown
    nothing
  end repeat
  puppet
  put "V1" into field "gGlossaryframe"
  put "clin29" into field "gReturnMovie"
  put "termsback" into field "gReturnFrame"
  go to "terms"
  abort
end

-- ===== member 58 [script] name='' spec=0001
on mouseDown
  endsetUpSprites [46,47,48]
  updateStage
  repeat while the stillDown
    nothing
  end repeat
  puppet
  put "E2" into field "gGlossaryframe"
  put "clin29" into field "gReturnMovie"
  put "termsback" into field "gReturnFrame"
  go to "terms"
  abort
end

