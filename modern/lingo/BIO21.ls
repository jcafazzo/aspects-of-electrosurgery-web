-- ===== member 35 [script] name='' spec=0003
on startMovie
  put "0" into field "Time"
  put "0" into field "Time2"
  repeat with i = 43 to 48
    set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"]
  end repeat
  repeat with j = 13 to 15
    set the cursor of sprite (j) to [the number of member "pointer", the number of member "pointer mask"]
  end repeat
end startmovie

------------------------------------------------------

on monitor
  if field "Time" = 600 then
    put 600 into field "Time2"
  end if
end monitor

------------------------------------------------------

on puppet
  repeat with i = 1 to 48 
    set the puppet of sprite (i) to false
    updatestage
  end repeat
end puppet

------------------------------------------------------

on pauseIt theDVSprite
  set the movieRate of sprite theDVSprite = 0
  updateStage
end

------------------------------------------------------

-- ===== member 36 [script] name='' spec=0003
on highlight
  if rollOver (48) then
    put the castnum of sprite 48 into variable
    set variable = member 979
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
    set variable = member 978
    set the castnum of sprite 48 to variable
    updatestage
  else
    nothing
  end if
  
  if rollOver (47) then
    put the castnum of sprite 47 into variable
    set variable = member 977
    repeat while rollOver (47)
      set the castnum of sprite 47 to variable
      if the mouseDown then
        puppetSound "CLICK.wav"
        updateStage
        repeat while the stillDown
          nothing
        end repeat
        
        puppet
        go  "exit"
        abort
      end if
      updatestage 
    end repeat
    set variable = member 976
    set the castnum of sprite 47 to variable
    updatestage
  else
    nothing
  end if
  
  
  if rollOver (46) then
    put the castnum of sprite 46 into variable
    set variable = member 975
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
    set variable = member 974
    set the castnum of sprite 46 to variable
    updatestage
  else
    nothing
  end if
end highlight

-- ===== member 37 [script] name='' spec=0001
on mouseDown
  puppetSprite 13,TRUE
  set the castNum of sprite 13 to 7
  puppetSound  "CLICK.wav"
  updateStage
  repeat while the stillDown
    nothing
  end repeat
end

on mouseUp
  set the castNum of sprite 13 to 6
  puppet
  puppetSound 0
  updatestage
  go "next"
end

-- ===== member 38 [script] name='' spec=0001
on mouseDown
  puppetSprite 15,TRUE
  set the castNum of sprite 15 to 5
  puppetSound  "CLICK.wav"
  updateStage
  repeat while the stillDown
    nothing
  end repeat
end

on mouseUp
  set the castNum of sprite 15 to 4
  puppet
  puppetSound 0
  updatestage
  go  "last"
end

-- ===== member 39 [script] name='' spec=0001
on mouseDown
  puppetSprite 14,TRUE
  set the castNum of sprite 14 to 9
  puppetSound  "CLICK.wav"
  updateStage
  repeat while the stillDown
    nothing
  end repeat
end

on mouseUp
  set the castNum of sprite 14 to 8
  puppet
  puppetSound 0
  updatestage
  go "exit"
end

-- ===== member 40 [script] name='' spec=0001
on exitFrame
  puppetsprite 1,true
end

-- ===== member 41 [script] name='' spec=0001
on exitFrame
  if the machineType = 256 then
    go to frame 115 of movie "menu"
  else
    go to frame 115 of movie "macmenu"
  end if
end if
end

-- ===== member 42 [script] name='' spec=0001
on exitFrame
  if field "Time2"= 600 then
    go to frame 7
  end if
  put "Rate:"&&(the movieRate of sprite 1) into line 1 of text
  put "Time:"&&(the movieTime of sprite 1) into line 2 of text
  put "Volume:"&&(the volume of sprite 1) into line 3 of text
  put text into member "vcrdata"
  put the movieTime of sprite 1 into field "Time"
  monitor
  go to the frame
  puppetSprite 1, False
  updateStage
end

-- ===== member 43 [script] name='' spec=0001
on exitFrame
  highlight
  updatestage
  go the frame 
end

-- ===== member 44 [script] name='' spec=0001
on mouseDown
  
  puppetSprite 13,TRUE
  set the castNum of sprite 13 to 7
  puppetSound  "CLICK.wav"
  updateStage
  repeat while the stillDown
    nothing
  end repeat
end

on mouseUp
  set the castNum of sprite 13 to 6
  puppet
  puppetSound 0
  updatestage
  go "next"
end

-- ===== member 45 [script] name='' spec=0001
on mouseDown
  
  puppetSprite 14,TRUE
  set the castNum of sprite 14 to 9
  puppetSound  "CLICK.wav"
  updateStage
  repeat while the stillDown
    nothing
  end repeat
end

on mouseUp
  set the castNum of sprite 14 to 8
  puppet
  puppetSound 0
  updatestage
  go "exit"
end

-- ===== member 46 [script] name='' spec=0001
on mouseDown
  
  puppetSprite 15,TRUE
  set the castNum of sprite 15 to 5
  puppetSound  "CLICK.wav"
  updateStage
  repeat while the stillDown
    nothing
  end repeat
end

on mouseUp
  set the castNum of sprite 15 to 4
  puppet
  puppetSound 0
  updatestage
  go  "last"
end

-- ===== member 47 [script] name='' spec=0001
on exitFrame
  go to frame 1 of movie "Bio22"
end

-- ===== member 50 [script] name='' spec=0001
on exitFrame
  go to frame 1 of movie "Bio20"
end

-- ===== member 57 [script] name='' spec=0001
on exitFrame
  go to frame 3
end

-- ===== member 60 [script] name='' spec=0001
on exitFrame
  if soundbusy (1) then
    go to frame 1
  else
    go to frame 82
  end if
end if

end

-- ===== member 66 [script] name='' spec=0001
on exitFrame
  
end

-- ===== member 67 [script] name='' spec=0001
on exitFrame
  go to marker(0)
end

-- ===== member 74 [script] name='' spec=0003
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



on setUpSprites spriteList
  repeat with n = 1 to count (spriteList)
    set thisSprite = getAt(spriteList,n)
    puppetSprite thisSprite, true
  end repeat
end

on endSetUpSprites spriteList
  repeat with n = 1 to count (spriteList)
    set thisSprite = getAt(spriteList,n)
    puppetSprite thisSprite, false
  end repeat
end

-- ===== member 75 [script] name='' spec=0001
on exitFrame
  setUpSprites [46,47,48]
  animationRoll [46,47,48],[11,13,15],[10,12,14]
  updatestage
  abort
end

-- ===== member 76 [script] name='' spec=0001
on mouseDown
  puppet
  endsetUpSprites [46,47,48]
  puppetSound  "CLICK.wav"
  updateStage
  repeat while the stillDown
    nothing
  end repeat
  puppetsound 0
  updatestage
  go  "last"
end

-- ===== member 77 [script] name='' spec=0001
on exitFrame
  setUpSprites [46,47,48]
  animationRoll [46,47,48],[11,13,15],[10,12,14]
  updatestage
  go marker (0)
end

-- ===== member 78 [script] name='' spec=0001
on mouseDown
  puppet
  endsetUpSprites [46,47,48]
  puppetSound  "CLICK.wav"
  updateStage
  repeat while the stillDown
    nothing
  end repeat
  puppetsound 0
  updatestage
  go  "next"
end

-- ===== member 79 [script] name='' spec=0001
on mouseDown
  puppet
  endsetUpSprites [46,47,48]
  puppetSound  "CLICK.wav"
  updateStage
  repeat while the stillDown
    nothing
  end repeat
  puppetsound 0
  updatestage
  go  "exit"
end

-- ===== member 80 [script] name='' spec=0001
on exitframe
  global gGlossaryframe, gReturnMovie, gReturnFrame
  set gReturnMovie = field "gReturnMovie"
  set gReturnFrame = field "gReturnFrame"
  set gGlossaryframe = field "gGlossaryframe"
  go to frame 1 of movie "terms"
end

-- ===== member 84 [script] name='' spec=0003
on texthighlight
  repeat with i = 38 to 40
    if rollOver (i) then
      repeat while rollOver (i)
        set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"] 
        if the mouseDown then
          puppet
          put "I1" into field "gGlossaryframe"
          put "Bio18" into field "gReturnMovie"
          put "termsback" into field "gReturnFrame"
          go to "terms"
          abort
        end if
        updatestage
      end repeat
      updatestage
    end if
  end repeat
  
  
  
  if rollOver (41) then
    repeat while rollOver (41)
      set the cursor of sprite (41) to [the number of member "pointer", the number of member "pointer mask"] 
      if the mouseDown then
        puppet
        put "C4" into field "gGlossaryframe"
        put "Bio18" into field "gReturnMovie"
        put "termsback" into field "gReturnFrame"
        go to "terms"
        abort
      end if
      updatestage
    end repeat
    updatestage
  end if
  
  
  if rollOver (42) then
    repeat while rollOver (42)
      set the cursor of sprite (42) to [the number of member "pointer", the number of member "pointer mask"] 
      if the mouseDown then
        puppet
        put "A1" into field "gGlossaryframe"
        put "Bio18" into field "gReturnMovie"
        put "termsback" into field "gReturnFrame"
        go to "terms"
        abort
      end if
      updatestage
    end repeat
    updatestage
  end if
  
  if rollOver (43) then
    repeat while rollOver (43)
      set the cursor of sprite (43) to [the number of member "pointer", the number of member "pointer mask"] 
      if the mouseDown then
        puppet
        put "E3" into field "gGlossaryframe"
        put "Bio18" into field "gReturnMovie"
        put "termsback" into field "gReturnFrame"
        go to "terms"
        abort
      end if
      updatestage
    end repeat
    updatestage
  end if
  
  if rollOver (44) then
    repeat while rollOver (44)
      set the cursor of sprite (44) to [the number of member "pointer", the number of member "pointer mask"] 
      if the mouseDown then
        puppet
        put "E3" into field "gGlossaryframe"
        put "Bio18" into field "gReturnMovie"
        put "termsback" into field "gReturnFrame"
        go to "terms"
        abort
      end if
      updatestage
    end repeat
    updatestage
  end if
  
  repeat with ii = 44 to 45
    if rollOver (ii) then
      repeat while rollOver (ii)
        set the cursor of sprite (ii) to [the number of member "pointer", the number of member "pointer mask"] 
        if the mouseDown then
          puppet
          put "V1" into field "gGlossaryframe"
          put "Bio18" into field "gReturnMovie"
          put "termsback" into field "gReturnFrame"
          go to "terms"
          abort
        end if
        updatestage
      end repeat
      updatestage
    end if
  end repeat
  
end

-- ===== member 85 [script] name='' spec=0001
on exitFrame
  go to frame 82
end

-- ===== member 86 [script] name='' spec=0001
on mouseDown
  puppet
  endsetUpSprites [46,47,48]
  repeat while the stillDown
    nothing
  end repeat
  puppetsound 0
  updatestage
  put "V1" into field "gGlossaryframe"
  put  "Bio21" into field "gReturnMovie"
  go  "terms"
end

-- ===== member 87 [script] name='' spec=0001
on mouseDown
  puppet
  endsetUpSprites [46,47,48]
  puppetSound  "CLICK.wav"
  updateStage
  repeat while the stillDown
    nothing
  end repeat
  puppetsound 0
  updatestage
  put "C9" into field "gGlossaryframe"
  put  "Bio21" into field "gReturnMovie"
  go  "terms"
end

-- ===== member 89 [script] name='' spec=0001
on mouseDown
  puppet
  endsetUpSprites [46,47,48]
  puppetSound  "CLICK.wav"
  updateStage
  repeat while the stillDown
    nothing
  end repeat
  puppetsound 0
  updatestage
  put "C3" into field "gGlossaryframe"
  put  "Bio21" into field "gReturnMovie"
  go  "terms"
end

-- ===== member 91 [script] name='' spec=0001
on exitFrame
  abort
end

