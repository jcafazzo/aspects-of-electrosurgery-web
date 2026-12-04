-- ===== member 28 [script] name='' spec=0003
on startmovie
  repeat with i = 45 to 48
    set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"]
  end repeat
end startmovie

------------------------------------------------------------------------------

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

------------------------------------------------------------------------------

on endSetUpSprites spriteList
  repeat with n = 1 to count (spriteList)
    set thisSprite = getAt(spriteList,n)
    puppetSprite thisSprite, false
  end repeat
end

------------------------------------------------------------------------------

on highlight
  if rollOver (47) then
    put the castnum of sprite 47 into variable
    set variable = variable + 1
    repeat while rollOver (47)
      set the cursor of sprite (47) to [the number of member "pointer", the number of member "pointer mask"]
      set the castnum of sprite 47 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        go "exit"
        abort
      end if
      updatestage 
    end repeat
    set variable = variable - 1
    set the castnum of sprite 47 to variable
    updatestage
  else
    nothing
  end if
  
  if rollOver (45) then
    put the castnum of sprite 45 into variable
    set variable = variable + 1
    repeat while rollOver (45)
      set the cursor of sprite (45) to [the number of member "pointer", the number of member "pointer mask"]
      set the castnum of sprite 45 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        go "next"
        abort
      end if
      updatestage 
    end repeat
    set variable = variable - 1
    set the castnum of sprite 45 to variable
    updatestage
  else
    nothing
  end if
  
end highlight

--------------------------------------------------------------------------------------


on highlight2
  if rollOver (9) then
    put the castnum of sprite 9 into variable
    put the castnum of sprite 13 into variable2
    set variable = variable + 1
    repeat while rollOver (9)
      set the cursor of sprite (9) to [the number of member "pointer", the number of member "pointer mask"]
      set the castnum of sprite 9 to variable
      if the mouseDown then
        repeat while the stillDown
          set variable2 = member 36
          set the castnum of sprite 13 to variable2
        end repeat
      end if
      updatestage 
    end repeat
    set variable = variable - 1
    set the castnum of sprite 9 to variable
    set variable2 = member 35
    set the castnum of sprite 13 to variable2
    updatestage
  else
    nothing
  end if
  if rollOver (10) then
    put the castnum of sprite 10 into variable
    put the castnum of sprite 13 into variable2
    set variable = variable + 1
    repeat while rollOver (10)
      set the cursor of sprite (10) to [the number of member "pointer", the number of member "pointer mask"]
      set the castnum of sprite 10 to variable
      if the mouseDown then
        repeat while the stillDown
          set variable2 = member 36
          set the castnum of sprite 13 to variable2
        end repeat
      end if
      updatestage 
    end repeat
    set variable = variable - 1
    set the castnum of sprite 10 to variable
    set variable2 = member 35
    set the castnum of sprite 13 to variable2
    updatestage
  else
    nothing
  end if
  
  if rollOver (11) then
    put the castnum of sprite 11 into variable
    put the castnum of sprite 13 into variable2
    set variable = variable + 1
    repeat while rollOver (11)
      set the cursor of sprite (11) to [the number of member "pointer", the number of member "pointer mask"]
      set the castnum of sprite 11 to variable
      
      if the mouseDown then
        repeat while the stillDown
          set variable2 = member 36
          set the castnum of sprite 13 to variable2
        end repeat
      end if
      updatestage 
    end repeat
    set variable = variable - 1
    set the castnum of sprite 11 to variable
    set variable2 = member 35
    set the castnum of sprite 13 to variable2
    updatestage
  else
    nothing
  end if
  
end highlight2


on highlight3
  if rollOver (45) then
    put the castnum of sprite 45 into variable
    set variable = variable + 1
    repeat while rollOver (45)
      set the cursor of sprite (45) to [the number of member "pointer", the number of member "pointer mask"]
      set the castnum of sprite 45 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        go "exit"
        abort
      end if
      updatestage 
    end repeat
    set variable = variable - 1
    set the castnum of sprite 45 to variable
    updatestage
  else
    nothing
  end if
end highlight3

------------------------------------------------------------------------------

on setUpSprites spriteList
  repeat with n = 1 to count (spriteList)
    set thisSprite = getAt(spriteList,n)
    puppetSprite thisSprite, true
  end repeat
end

------------------------------------------------------------------------------

on vcrbuttons
  if rollOver (17) then
    put the castnum of sprite 17 into variable
    put the castnum of sprite 6 into variable2
    set variable = member 14
    set variable2 = member 29
    repeat while rollOver (17)  
      set the cursor of sprite (17) to [the number of member "pointer", the number of member "pointer mask"]
      set the castnum of sprite 17 to variable
      set the castnum of sprite 6 to variable2
      if the mouseDown then
        set variable = member 15
        set the castnum of sprite 17 to variable
        updatestage
      else
        set variable = member 14
        set the castnum of sprite 17 to variable
      end if
      updatestage
    end repeat
    set variable = member 13
    set the castnum of sprite 17 to variable
    set variable2 = member 28
    set the castnum of sprite 6 to variable2
    updatestage
  else
    nothing
  end if
  
  if rollOver (18) then
    put the castnum of sprite 18 into variable
    put the castnum of sprite 6 into variable2
    set variable = member 17
    set variable2 = member 31
    repeat while rollOver (18)
      set the cursor of sprite (18) to [the number of member "pointer", the number of member "pointer mask"]
      set the castnum of sprite 18 to variable
      set the castnum of sprite 6 to variable2
      if the mouseDown then
        set variable = member 18
        set the castnum of sprite 18 to variable
        updatestage
      else
        set variable = member 17
        set the castnum of sprite 18 to variable
      end if
      updatestage
    end repeat
    set variable = member 16
    set the castnum of sprite 18 to variable
    set variable2 = member 28
    set the castnum of sprite 6 to variable2
    updatestage
  else
    nothing
  end if
  
  if rollOver (19) then
    put the castnum of sprite 19 into variable
    put the castnum of sprite 6 into variable2
    set variable = member 20
    set variable2 = member 30
    repeat while rollOver (19)
      set the cursor of sprite (19) to [the number of member "pointer", the number of member "pointer mask"]
      set the castnum of sprite 19 to variable
      set the castnum of sprite 6 to variable2
      if the mouseDown then
        set variable = member 21
        set the castnum of sprite 19 to variable
        updatestage
      else
        set variable = member 20
        set the castnum of sprite 19 to variable
        updatestage
      end if
    end repeat
    set variable = member 19
    set the castnum of sprite 19 to variable
    set variable2 = member 28
    set the castnum of sprite 6 to variable2
    updatestage
  else
    nothing
  end if
  
  
  if rollOver (20) then
    put the castnum of sprite 20 into variable
    put the castnum of sprite 6 into variable2
    set variable = member 26
    set variable2 = member 32
    repeat while rollOver (20)
      set the cursor of sprite (20) to [the number of member "pointer", the number of member "pointer mask"]
      set the castnum of sprite 20 to variable
      set the castnum of sprite 6 to variable2
      if the mouseDown then
        set variable = member 27
        set the castnum of sprite 20 to variable
        updatestage
      else
        set variable = member 26
        set the castnum of sprite 20 to variable
      end if
      updatestage
    end repeat
    set variable = member 25
    set the castnum of sprite 20 to variable
    set variable2 = member 28
    set the castnum of sprite 6 to variable2
    updatestage
  else
    nothing
  end if
  
  if rollOver (21) then
    put the castnum of sprite 21 into variable
    put the castnum of sprite 6 into variable2
    set variable2 = member 33
    set variable = member 23
    repeat while rollOver (21)
      set the cursor of sprite (21) to [the number of member "pointer", the number of member "pointer mask"]
      set the castnum of sprite 21 to variable
      set the castnum of sprite 6 to variable2
      if the mouseDown then
        set variable = member 24
        set the castnum of sprite 21 to variable
        updatestage
      else
        set variable = member 23
        set the castnum of sprite 21 to variable
      end if
      updatestage
    end repeat
    set variable = member 22
    set the castnum of sprite 21 to variable
    set variable2 = member 28
    set the castnum of sprite 6 to variable2
    updatestage
  else
    nothing
  end if
end vcrbuttons   

----------------------------------------------------------------------------------------

on texthighlight
  if rollOver (6) then
    put the castnum of sprite 13 into variable2
    repeat while rollOver (6)
      set the cursor of sprite (6) to [the number of member "pointer", the number of member "pointer mask"]
      if the mouseDown then
        repeat while the stillDown
          set variable2 = member 36
          set the castnum of sprite 13 to variable2
        end repeat
      end if
      updatestage 
    end repeat
    set variable2 = member 35
    set the castnum of sprite 13 to variable2
    updatestage
  else
    nothing
  end if
end

----------------------------------------------------------------------------------------

on slide
  if rollOver (7) then
    repeat while rollOver (7)
      put slider() into percent
      slider
      set the cursor of sprite (7) to [the number of member "pointer", the number of member "pointer mask"]
      if the mouseDown then
        repeat while the stillDown
          put slider() into percent
          slider  
        end repeat
      end if
      updatestage 
    end repeat
    updatestage
  else
    nothing
  end if
end

------------------------------------------------------------------------------

on slider
  global vPos
  put sprite 7 into spriteNum
  puppetSprite spriteNum, TRUE
  put the rect of sprite 6 into limitRect
  put the top of limitRect  into topLimit
  put the bottom of limitRect  into bottomLimit
  repeat while the mouseDown
    put the mouseV into vPos
    put max(topLimit,vPos) into vPos
    put min(bottomLimit,vPos) into vPos
    set the locV of sprite spriteNum = vPos
    updateStage
  end repeat
  put float(vPos- topLimit)/float(bottomLimit - topLimit) into percent
  return percent
end 

------------------------------------------------------------------------------

-- ===== member 29 [script] name='' spec=0001
on exitFrame
  highlight
  updatestage
  go the frame
end

-- ===== member 30 [script] name='' spec=0001
on exitframe
  if the machineType = 256 then
    go to frame 1 of movie "Aes3"
  else
    go to frame 1 of movie "macaes3"
  end if
end

-- ===== member 31 [script] name='' spec=0001
on exitframe
  if the machineType = 256 then
    go to frame 1 of movie "Aes3"
  else
    go to frame 1 of movie "macaes3"
  end if
end

