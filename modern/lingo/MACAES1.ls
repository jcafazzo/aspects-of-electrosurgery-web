-- ===== member 6 [script] name='' spec=0003
on startMovie 
  
  put "0" into field "Time"
  put "0" into field "Time2"
  
  set the soundLevel to 5
  set the volume of sound 1 to 255
  set the volume of sound 2 to 0
  
  ------------------------------------------------------------
  
on endSetUpSprites spriteList
  repeat with n = 1 to count (spriteList)
    set thisSprite = getAt(spriteList,n)
    puppetSprite thisSprite, false
  end repeat
end

------------------------------------------------------------

on goToTheEnd theDVSprite
  put trackStopTime(sprite theDVSprite,1) into temp
  set the movieRate of sprite theDVSprite = 0
  set the movieTime of sprite theDVSPrite = temp
  updateStage
end

------------------------------------------------------------


on monitor
  if field "Time" = 1976 then
    put 1976 into field "Time2"
  end if
end monitor

------------------------------------------------------------------

on movieTime 
  if the movieTime of sprite 24 = 1976 then
    put "1976" into field "Time2"
    abort
  end if
end

------------------------------------------------------------------

on pauseIt theDVSprite
  set the movieRate of sprite theDVSprite = 0
  updateStage
end

------------------------------------------------------------

on playTheMovie theDVSprite
  set the movieRate of sprite theDVSprite = 1
  updateStage
end

------------------------------------------------------------

on puppet
  repeat with i = 1 to 48
    set the puppet of sprite (i) to false
    updatestage
  end repeat
end puppet

------------------------------------------------------------

on stepAhead theDVSprite
  set the movieRate of sprite theDVSprite = 0
  put the movieTime of sprite theDVSprite  into temp
  set the movieTIme of sprite theDVSprite = temp + 3
  updateStage
end

------------------------------------------------------------

on setUpSprites spriteList
  repeat with n = 1 to count (spriteList)
    set thisSprite = getAt(spriteList,n)
    puppetSprite thisSprite, true
  end repeat
end

------------------------------------------------------------

on rewindIt theDVSprite
  set the movieRate of sprite theDVSprite = 0
  set the movieTime of sprite theDVSPrite = 0
  updateStage
end

------------------------------------------------------------

on rewind theDVSprite
  set the movieRate of sprite theDVSprite =0
  set the movieRate of sprite 24 to 0
  set the movieTime of sprite 24 to 0
  updatestage
end

------------------------------------------------------------

on stepBack theDVSprite
  set the movieRate of sprite theDVSprite = 0
  put the movieTime of sprite theDVSprite  into temp
  set the movieTIme of sprite theDVSprite = temp - 3
  updateStage
end

------------------------------------------------------------

on stopIt theDVSprite
  set the movieRate of sprite theDVSprite = 0
  updateStage
end

------------------------------------------------------------

-- ===== member 7 [script] name='' spec=0001
on mouseDown
  pauseIt 24
  puppetSprite 24, false
  repeat while the stillDown
    nothing
  end repeat
end

on mouseUp
  puppet
  puppetSound 0
  updatestage
  go "next"
  abort
end

-- ===== member 8 [script] name='' spec=0001
on exitframe
  go to frame 1 of movie "macAes1a"
end

-- ===== member 9 [script] name='' spec=0001
on exitFrame
  put "Rate:"&&(the movieRate of sprite 24) into line 1 of text
  put "Time:"&&(the movieTime of sprite 24) into line 2 of text
  put "Volume:"&&(the volume of sprite 24) into line 3 of text
  put text into member "vcrdata"
  put the movieTime of sprite 24 into field "Time"
  puppetSprite 24, False
  puppet
  updateStage
  go "next"
  abort
end

-- ===== member 10 [script] name='' spec=0001
on exitFrame
  if field "Time2"= 1976 then
    go to frame 6
  end if
  put "Rate:"&&(the movieRate of sprite 24) into line 1 of text
  put "Time:"&&(the movieTime of sprite 24) into line 2 of text
  put "Volume:"&&(the volume of sprite 24) into line 3 of text
  put text into member "vcrdata"
  put the movieTime of sprite 24 into field "Time"
  monitor
  go to the frame
  puppetSprite 24, False
  updateStage
end

-- ===== member 11 [script] name='' spec=0001
on exitFrame
  puppetSprite 24, true
end

-- ===== member 12 [script] name='' spec=0001
on exitframe
  if the machineType = 256 then
    go to frame 125 of movie "menu"
  else
    go to frame 125 of movie "macmenu"
  end if
end

